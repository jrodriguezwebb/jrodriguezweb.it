export interface NimoChatRequest {
  message: string;
  conversationId?: string;
  visitorId?: string;
}

interface NimoChatResponse {
  conversationId: string;
  visitorId?: string;
  reply: {
    markdown: string;
    references?: { title: string; url?: string; excerpt?: string }[];
  };
}

interface NimoChatOptions {
  signal: AbortSignal;
  onDelta?: (text: string) => void;
}

const tokenLimit = 12 * 1024;
const streamLimit = 256 * 1024;

function parseResponse(payload: unknown): NimoChatResponse {
  const result = payload as Partial<NimoChatResponse> | null;
  if (
    typeof result?.conversationId !== "string" ||
    !result.conversationId ||
    result.conversationId.length > tokenLimit ||
    typeof result.reply?.markdown !== "string"
  ) {
    throw new Error("Invalid Nimo chat response");
  }
  return { conversationId: result.conversationId, visitorId: result.visitorId, reply: result.reply };
}

async function readChatStream(response: Response, { signal, onDelta }: NimoChatOptions) {
  if (!response.body) throw new Error("Missing Nimo chat stream");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let bytesRead = 0;
  try {
    while (true) {
      signal.throwIfAborted();
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) throw new Error("Nimo chat stream ended before the reply");
      bytesRead += value.byteLength;
      if (bytesRead > streamLimit) throw new Error("Nimo chat stream exceeded its size limit");
      buffer += decoder.decode(value, { stream: true });

      // The site's Worker emits LF-terminated frames with JSON on a single data line.
      let end: number;
      while ((end = buffer.indexOf("\n\n")) !== -1) {
        const [event, data] = buffer.slice(0, end).split("\n");
        buffer = buffer.slice(end + 2);
        if (event === "event: error") throw new Error("Nimo chat stream failed");
        if (!data?.startsWith("data: ")) continue;
        if (event === "event: done") return parseResponse(JSON.parse(data.slice(6)));
        if (event === "event: delta") {
          const text: unknown = JSON.parse(data.slice(6))?.text;
          if (typeof text === "string") onDelta?.(text);
        }
      }
    }
  } finally {
    try { await reader.cancel(); } catch { /* The connection can already be closed. */ }
    reader.releaseLock();
  }
}

// Nimo Chat's built-in adapter allows only 512 characters for an ID.
// This Worker returns an opaque history token of up to 12 KiB.
export const nimoChatAdapter = {
  async send(request: NimoChatRequest, options: NimoChatOptions): Promise<NimoChatResponse> {
    const response = await fetch("/api/chat", {
      method: "POST",
      credentials: "omit",
      redirect: "error",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify(request),
      signal: options.signal,
    });
    if (!response.ok) {
      await response.body?.cancel().catch(() => undefined);
      throw Object.assign(new Error("Nimo chat request failed"), { status: response.status });
    }
    return response.headers.get("Content-Type")?.startsWith("text/event-stream")
      ? readChatStream(response, options)
      : parseResponse(await response.json());
  },
};
