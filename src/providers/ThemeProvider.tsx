"use client";

import { useEffect, type CSSProperties } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTheme, setThemeStatus } from "@/features/theme/themeSlice";
import { getActiveCustomerTheme } from "@/features/theme/themeService";
import type { StorefrontTheme } from "@/features/theme/themeTypes";

const baseTheme: StorefrontTheme = {
  id: 0,
  name: "Bud & Things Base",
  code: "bud-and-things-base",
  settings: {
    typography: {
      font_family: "Inter, sans-serif",
      heading_font: "Cormorant Garamond, Georgia, serif",
      base_size: "0.875rem",
      heading_weight: "600",
      line_height: "1.5",
    },
    buttons: { radius: "5px", font_weight: "600" },
    cards: { radius: "8px", shadow: "0 3px 14px rgba(48, 18, 20, 0.08)" },
    colors: {
      primary: "#730F2C",
      secondary: "#2A080D",
      accent: "#D6A34A",
      background: "#F7EFE2",
      surface: "#FFFDF9",
      text: "#2A080D",
      text_alternate: "#FBE9C2",
      muted: "#786B63",
      border: "#E8DFD2",
      success: "#198754",
      warning: "#ffc107",
      danger: "#dc3545",
      info: "#0dcaf0",
    },
  },
};

const colorPattern = /^#[0-9a-fA-F]{3,8}$/;
const sizePattern = /^\d+(?:\.\d+)?(?:px|rem|em)$/;
const weightPattern = /^[1-9]00$/;
const fontPattern = /^[a-zA-Z0-9 ,"'_-]+$/;

function valid(value: string | undefined, fallback: string, pattern: RegExp) {
  return value && pattern.test(value) ? value : fallback;
}

function themeVariables(theme: StorefrontTheme): CSSProperties {
  const s = theme.settings;
  const c = s.colors ?? {};
  const t = s.typography ?? {};
  const b = s.buttons ?? {};
  const card = s.cards ?? {};

  const vars: Record<string, string> = {
    "--color-primary": valid(c.primary, "#730F2C", colorPattern),
    "--color-secondary": valid(c.secondary, "#2A080D", colorPattern),
    "--color-accent": valid(c.accent, "#D6A34A", colorPattern),
    "--color-background": valid(c.background, "#F7EFE2", colorPattern),
    "--color-surface": valid(c.surface, "#FFFDF9", colorPattern),
    "--color-text": valid(c.text, "#2A080D", colorPattern),
    "--color-muted": valid(c.muted, "#786B63", colorPattern),
    "--color-border": valid(c.border, "#E8DFD2", colorPattern),
    "--font-body": valid(t.font_family, "Inter, sans-serif", fontPattern),
    "--font-heading": valid(t.heading_font, "Cormorant Garamond, Georgia, serif", fontPattern),
    "--font-size-base": valid(t.base_size, "14px", sizePattern),
    "--line-height-base": valid(t.line_height, "1.5", /^\d+(?:\.\d+)?$/),
    "--heading-weight": valid(t.heading_weight, "600", weightPattern),
    "--button-radius": valid(b.radius, "5px", sizePattern),
    "--button-font-weight": valid(b.font_weight, "600", weightPattern),
    "--card-radius": valid(card.radius, "8px", sizePattern),
    "--card-shadow": valid(card.shadow, "0 3px 14px rgba(48, 18, 20, 0.08)", /^[\w\s(),.#%-]+$/),
  };

  return vars as CSSProperties;
}

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const activeTheme = useAppSelector((state) => state.theme.activeTheme);
  const theme = activeTheme ?? baseTheme;

  useEffect(() => {
    let cancelled = false;
    const endpoint = process.env.NEXT_PUBLIC_STOREFRONT_THEME_URL;

    async function loadTheme() {
      if (!endpoint) {
        dispatch(setTheme(baseTheme));
        return;
      }

      dispatch(setThemeStatus("loading"));

      try {
        const remoteTheme = await getActiveCustomerTheme();
        if (!cancelled) dispatch(setTheme(remoteTheme));
      } catch (error) {
        console.error("Could not load customer theme; using base theme.", error);
        if (!cancelled) {
          dispatch(setTheme(baseTheme));
          dispatch(setThemeStatus("error"));
        }
      }
    }

    void loadTheme();
    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return (
    <div
      className="theme-root min-h-screen"
      style={themeVariables(theme)}
      data-theme={theme.code}
      data-seasonal-effect={theme.settings.seasonal?.enabled ? theme.settings.seasonal.effect ?? "none" : "none"}
    >
      {children}
    </div>
  );
}
