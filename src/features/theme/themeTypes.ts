export interface ThemeSettings {
  typography?: {
    font_family?: string;
    heading_font?: string;
    base_size?: string;
    heading_weight?: string;
    line_height?: string;
  };
  buttons?: {
    radius?: string;
    font_weight?: string;
  };
  cards?: {
    radius?: string;
    shadow?: string;
  };
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    surface?: string;
    text?: string;
    text_alternate?: string;
    muted?: string;
    border?: string;
    success?: string;
    warning?: string;
    danger?: string;
    info?: string;
  };
  seasonal?: {
    enabled?: boolean;
    effect?: "none" | "snowfall" | "hearts" | "confetti" | "diyas";
    header_decoration?: string | null;
    footer_decoration?: string | null;
    show_seasonal_banner?: boolean;
  };
}

export interface StorefrontTheme {
  id: number;
  name: string;
  code: string;
  settings: ThemeSettings;
}

export type ThemeStatus = "idle" | "loading" | "success" | "error";
