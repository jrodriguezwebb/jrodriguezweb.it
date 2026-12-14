import type {IconName} from "./Icon";

export const socialLinks = [
  {label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/jrodriguezweb/"},
  {label: "GitHub", icon: "github", href: "https://github.com/jrodriguezwebb"},
  {label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@jrodriguezweb"},
  {label: "Instagram", icon: "instagram", href: "https://www.instagram.com/jrodriguezweb.it"},
  {label: "Facebook", icon: "facebook", href: "https://www.facebook.com/jrodriguezweb.2026"},
] as const satisfies readonly {label: string; icon: IconName; href: string}[];
