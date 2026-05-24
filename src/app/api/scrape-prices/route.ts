import { NextResponse } from "next/server";
import { STATIC_PRICE_DATA, type PriceComparison } from "@/data/prices";

// This route attempts to scrape live prices from Tesco's public search API.
// Tesco has a public-facing product search that returns JSON — no authentication required.
// Falls back to static data if the scrape fails or times out.

const TESCO_SEARCH_BASE = "https://www.tesco.com/groceries/en-GB/search?query=";

const SEARCH_TERMS = [
  { query: "gluten free cornflour", key: "Cornstarch / Cornflour" },
  { query: "gluten free flour blend", key: "GF Flour Blend (Basic)" },
  { query: "psyllium husk", key: "Psyllium Husk Powder" },
  { query: "apple cider vinegar", key: "Apple Cider Vinegar" },
  { query: "rice flour", key: "White Rice Flour" },
];

interface TescoProduct {
  name: string;
  price: { actual: number };
  details?: { packageDimensions?: { netContent?: number } };
  href?: string;
}

async function scrapeTescoSearch(query: string): Promise<TescoProduct[]> {
  const url = `${TESCO_SEARCH_BASE}${encodeURIComponent(query)}&count=5`;

  const res = await fetch(url, {
    headers: {
      Accept: "text/html,application/xhtml+xml",
      "User-Agent":
        "Mozilla/5.0 (compatible; ScrappyBaker/1.0; price comparison tool for coeliac community)",
      "Accept-Language": "en-GB,en;q=0.9",
    },
    signal: AbortSignal.timeout(6000),
  });

  if (!res.ok) {
    throw new Error(`Tesco fetch failed: ${res.status}`);
  }

  const html = await res.text();

  // Tesco embeds product data in a __NEXT_DATA__ JSON blob in the page
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) {
    throw new Error("Could not find __NEXT_DATA__ in Tesco response");
  }

  const data = JSON.parse(match[1]);

  // Navigate the Next.js data structure to find product listings
  const productCards =
    data?.props?.pageProps?.initialState?.productsByCategory?.[""] ||
    data?.props?.pageProps?.results?.productItems ||
    data?.props?.pageProps?.initialState?.searchResultsPage?.products?.results ||
    [];

  if (!Array.isArray(productCards) || productCards.length === 0) {
    throw new Error("No product data found in Tesco response");
  }

  return productCards
    .slice(0, 5)
    .map((item: Record<string, unknown>) => ({
      name: (item.product as Record<string, unknown>)?.title as string || (item.title as string) || "Unknown product",
      price: { actual: ((item.product as Record<string, unknown>)?.price as Record<string, number>)?.actual || (item.price as Record<string, number>)?.actual || 0 },
      href: (item.product as Record<string, unknown>)?.href as string || "",
    }));
}

function mergeLiveWithStatic(
  staticData: PriceComparison[],
  liveResults: Map<string, TescoProduct[]>
): PriceComparison[] {
  return staticData.map((category) => {
    const live = liveResults.get(category.ingredient);
    if (!live || live.length === 0) return category;

    // Splice in the top live Tesco result as the first product if we got one
    const liveProduct = live[0];
    const priceP = Math.round((liveProduct.price?.actual || 0) * 100);

    if (priceP === 0) return category;

    const updatedProduct = {
      ...category.products[0],
      name: liveProduct.name,
      pricePence: priceP,
      url: `https://www.tesco.com${liveProduct.href || ""}`,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };

    return {
      ...category,
      products: [updatedProduct, ...category.products.slice(1)],
    };
  });
}

export async function GET() {
  // Attempt live scrape with a 7-second total budget
  const liveResults = new Map<string, TescoProduct[]>();
  let scrapedCount = 0;

  await Promise.allSettled(
    SEARCH_TERMS.map(async ({ query, key }) => {
      try {
        const products = await scrapeTescoSearch(query);
        liveResults.set(key, products);
        scrapedCount++;
      } catch {
        // Silently fall back to static for this ingredient
      }
    })
  );

  const data = scrapedCount > 0
    ? mergeLiveWithStatic(STATIC_PRICE_DATA, liveResults)
    : STATIC_PRICE_DATA;

  return NextResponse.json({
    data,
    meta: {
      source: scrapedCount > 0 ? "live+static" : "static-fallback",
      liveCount: scrapedCount,
      totalCategories: data.length,
      generatedAt: new Date().toISOString(),
      note:
        scrapedCount === 0
          ? "Live scraping unavailable. Showing last-known prices."
          : `Live Tesco prices fetched for ${scrapedCount} of ${SEARCH_TERMS.length} ingredients.`,
    },
  });
}
