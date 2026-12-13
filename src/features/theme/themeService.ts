import type { StorefrontTheme } from "./themeTypes";

interface ThemeApiResponse {
  data: StorefrontTheme;
}

export async function getActiveCustomerTheme(): Promise<StorefrontTheme> {
  const endpoint = process.env.NEXT_PUBLIC_STOREFRONT_THEME_URL;

  if (!endpoint) {
    throw new Error("NEXT_PUBLIC_STOREFRONT_THEME_URL is not configured.");
  }

  const response = await fetch(endpoint, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Theme API returned HTTP ${response.status}`);
  }

  const result = (await response.json()) as ThemeApiResponse;

  if (!result?.data?.settings || !result.data.code) {
    throw new Error("The theme API returned an unexpected response.");
  }

  return result.data;
}
