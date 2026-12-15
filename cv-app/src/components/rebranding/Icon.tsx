import type { SVGProps } from "react";
export type IconName = "code" | "chip" | "cloud" | "layers" | "bolt" | "play" | "arrow" | "send" | "linkedin" | "github" | "tiktok" | "instagram" | "facebook" | "link" | "share" | "menu" | "close" | "phone";
const paths: Record<IconName, React.ReactNode> = {
 code:<path d="m10 8-8 8 8 8m12-16 8 8-8 8M19 3l-6 26"/>,
 chip:<><rect x="7" y="7" width="18" height="18" rx="2"/><path d="M11 1v6m5-6v6m5-6v6m-10 18v6m5-6v6m5-6v6M1 11h6m-6 5h6m-6 5h6m18-10h6m-6 5h6m-6 5h6m-20 0 3-10 3 10m-5-3h4m4-7v10"/></>,
 cloud:<path d="M8 25h17a6 6 0 0 0 0-12h-1a9 9 0 0 0-17-2 7 7 0 0 0 1 14Z"/>,
 layers:<path d="m16 2 14 8-14 8L2 10Zm-14 15 14 8 14-8M2 24l14 7 14-7"/>,
 bolt:<path d="m19 1-15 18h11l-2 12 15-19H17Z"/>,
 play:<><rect x="2" y="5" width="28" height="22" rx="5"/><path d="m13 11 8 5-8 5Z" fill="currentColor" stroke="none"/></>,
 arrow:<path d="M3 16h25m-9-9 9 9-9 9"/>,
 send:<path d="m29 3-10 26-6-10L3 13Zm0 0L13 19m6 10-1-12"/>,
 linkedin:<><path d="M5 11v17m8-17v17m0-10c0-10 14-10 14 0v10" strokeWidth="4"/><circle cx="5" cy="4" r="2" fill="currentColor" stroke="none"/></>,
 github:<path fill="currentColor" stroke="none" d="M16 1a15 15 0 0 0-4.7 29.3c.8.1 1-.3 1-.7v-2.8c-4.2.9-5.1-1.8-5.1-1.8-.7-1.7-1.6-2.1-1.6-2.1-1.4-1 .1-1 .1-1 1.5.1 2.3 1.5 2.3 1.5 1.3 2.3 3.5 1.6 4.3 1.2.1-1 .5-1.6 1-2-3.4-.4-7-1.7-7-7.5 0-1.6.6-3 1.6-4-.2-.4-.7-2 .2-4 0 0 1.3-.4 4.1 1.5a14.4 14.4 0 0 1 7.6 0c2.9-1.9 4.1-1.5 4.1-1.5.9 2 .3 3.6.2 4 1 1 1.6 2.4 1.6 4 0 5.8-3.6 7.1-7 7.5.6.5 1 1.4 1 2.8v4.2c0 .4.3.8 1.1.7A15 15 0 0 0 16 1Z"/>,
 tiktok:<path d="M18 3h4c.5 4 2.8 6.6 6 7v4a13 13 0 0 1-6-2v9a8 8 0 1 1-8-8h1v4h-1a4 4 0 1 0 4 4Z"/>,
 instagram:<><rect x="3" y="3" width="26" height="26" rx="7"/><circle cx="16" cy="16" r="6"/><circle cx="23.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/></>,
 facebook:<path d="M18 29V17h5l.8-5H18V9c0-1.6.7-2.5 2.7-2.5H24V2h-4c-4.9 0-7.5 2.8-7.5 7v3H8v5h4.5v12Z" fill="currentColor" stroke="none"/>,
 link:<path d="m14 18 4-4m-7 9-2 2a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 0m2 8a5 5 0 0 0 7 0l6-6a5 5 0 0 0-7-7l-2 2"/>,
 share:<><circle cx="7" cy="16" r="3"/><circle cx="25" cy="7" r="3"/><circle cx="25" cy="25" r="3"/><path d="m10 15 12-6m-12 8 12 6"/></>,
 menu:<path d="M4 7h24M4 16h24M4 25h24"/>, close:<path d="m7 7 18 18M25 7 7 25"/>,
 phone:<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.72 2.79a2 2 0 0 1-.45 2.11L8.11 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.36 1.83.6 2.79.72A2 2 0 0 1 22 16.92z"/>
};
export default function Icon({name,...props}:SVGProps<SVGSVGElement>&{name:IconName}) {return <svg viewBox="0 0 32 32" className="icon" aria-hidden="true" {...props}>{paths[name]}</svg>;}
