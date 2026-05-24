export interface SupermarketProduct {
  name: string;
  aisleName: string; // e.g. "Free From aisle"
  supermarket: "aldi" | "lidl" | "asda" | "tesco" | "sainsburys";
  pricePence: number;
  weightG: number;
  pricePerKgPence: number;
  url: string;
  isGlutenFree: boolean;
  gfVerified: boolean; // confirmed GF by ingredient check, not just label
  tip?: string; // e.g. "Buy in the baking aisle, not the free-from aisle"
  lastUpdated: string;
}

export interface PriceComparison {
  ingredient: string;
  products: SupermarketProduct[];
  savingTip: string;
  cheapestPricePence: number;
  mostExpensivePricePence: number;
  maxSavingPence: number;
}

// Fallback static price data used when scraper fails or during SSR
// Based on approximate UK supermarket prices as of mid-2024
export const STATIC_PRICE_DATA: PriceComparison[] = [
  {
    ingredient: "Cornstarch / Cornflour",
    savingTip:
      "Skip the 'GF Free From' branded cornflour. Standard supermarket cornflour is naturally gluten-free and costs a third of the price.",
    cheapestPricePence: 55,
    mostExpensivePricePence: 199,
    maxSavingPence: 144,
    products: [
      {
        name: "Aldi Own-Brand Cornflour 500g",
        aisleName: "Baking aisle",
        supermarket: "aldi",
        pricePence: 55,
        weightG: 500,
        pricePerKgPence: 110,
        url: "https://www.aldi.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Naturally GF. No cross-contamination risk in production. Ignore the Free From aisle for this.",
        lastUpdated: "2024-07",
      },
      {
        name: "Asda Smart Price Cornflour 500g",
        aisleName: "Baking aisle",
        supermarket: "asda",
        pricePence: 60,
        weightG: 500,
        pricePerKgPence: 120,
        url: "https://groceries.asda.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Same product as free-from versions. Check the ingredients: it's pure maize starch.",
        lastUpdated: "2024-07",
      },
      {
        name: "Doves Farm GF Cornflour 110g",
        aisleName: "Free From aisle",
        supermarket: "tesco",
        pricePence: 175,
        weightG: 110,
        pricePerKgPence: 1590,
        url: "https://www.tesco.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "14x more expensive per kg than own-brand. The GF label is marketing — cornflour is always GF.",
        lastUpdated: "2024-07",
      },
    ],
  },
  {
    ingredient: "Psyllium Husk Powder",
    savingTip:
      "Buy from the health food or supplement aisle, not the baking aisle. Bulk packs from Holland & Barrett or Amazon work out at around £3 per 200g, which lasts 25 loaves.",
    cheapestPricePence: 299,
    mostExpensivePricePence: 599,
    maxSavingPence: 300,
    products: [
      {
        name: "Holland & Barrett Psyllium Husk Powder 200g",
        aisleName: "Health food / supplement",
        supermarket: "sainsburys",
        pricePence: 299,
        weightG: 200,
        pricePerKgPence: 1495,
        url: "https://www.hollandandbarrett.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Certified GF. Lasts 25+ loaves. Per-loaf cost is about 12p.",
        lastUpdated: "2024-07",
      },
      {
        name: "Doves Farm Psyllium Husk 100g",
        aisleName: "Free From aisle",
        supermarket: "tesco",
        pricePence: 349,
        weightG: 100,
        pricePerKgPence: 3490,
        url: "https://www.tesco.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Twice the price per gram of Holland & Barrett. Get the bigger bag.",
        lastUpdated: "2024-07",
      },
    ],
  },
  {
    ingredient: "GF Flour Blend (Basic)",
    savingTip:
      "Lidl and Aldi own-brand GF flour blends are identical in composition to branded versions at half the price. Buy two bags at once — GF flour absorbs ambient moisture so stock up.",
    cheapestPricePence: 130,
    mostExpensivePricePence: 380,
    maxSavingPence: 250,
    products: [
      {
        name: "Lidl Vitafit GF Plain Flour Blend 500g",
        aisleName: "Free From aisle",
        supermarket: "lidl",
        pricePence: 130,
        weightG: 500,
        pricePerKgPence: 260,
        url: "https://www.lidl.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Same rice flour and starch base as premium branded blends. Excellent value.",
        lastUpdated: "2024-07",
      },
      {
        name: "Aldi Specially Selected GF Plain Flour 500g",
        aisleName: "Free From aisle",
        supermarket: "aldi",
        pricePence: 149,
        weightG: 500,
        pricePerKgPence: 298,
        url: "https://www.aldi.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Only available in Aldi's 'Specialbuys' rotation. Stock up when it appears.",
        lastUpdated: "2024-07",
      },
      {
        name: "FREEE by Doves Farm GF Self Raising Flour 1kg",
        aisleName: "Free From aisle",
        supermarket: "tesco",
        pricePence: 330,
        weightG: 1000,
        pricePerKgPence: 330,
        url: "https://www.tesco.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Premium option. Contains added xanthan gum. Good but overpriced relative to Lidl own-brand.",
        lastUpdated: "2024-07",
      },
      {
        name: "Doves Farm GF White Bread Flour 1kg",
        aisleName: "Free From aisle",
        supermarket: "sainsburys",
        pricePence: 380,
        weightG: 1000,
        pricePerKgPence: 380,
        url: "https://www.sainsburys.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Specialist bread flour. Only needed if you're not using the tangzhong method with a regular blend.",
        lastUpdated: "2024-07",
      },
    ],
  },
  {
    ingredient: "Apple Cider Vinegar",
    savingTip:
      "Own-brand supermarket apple cider vinegar works identically to Bragg's or premium health-food brands. It's acetic acid — the brand does not affect baking performance.",
    cheapestPricePence: 65,
    mostExpensivePricePence: 450,
    maxSavingPence: 385,
    products: [
      {
        name: "Asda Apple Cider Vinegar 350ml",
        aisleName: "Condiments aisle",
        supermarket: "asda",
        pricePence: 65,
        weightG: 350,
        pricePerKgPence: 186,
        url: "https://groceries.asda.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Identical baking performance to Bragg's. Save the premium for salad dressing.",
        lastUpdated: "2024-07",
      },
      {
        name: "Tesco Own Brand ACV 350ml",
        aisleName: "Condiments aisle",
        supermarket: "tesco",
        pricePence: 75,
        weightG: 350,
        pricePerKgPence: 214,
        url: "https://www.tesco.com",
        isGlutenFree: true,
        gfVerified: true,
        lastUpdated: "2024-07",
      },
      {
        name: "Bragg Organic ACV 473ml",
        aisleName: "Health food aisle",
        supermarket: "sainsburys",
        pricePence: 450,
        weightG: 473,
        pricePerKgPence: 951,
        url: "https://www.sainsburys.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        tip: "5x the price. The 'mother' does nothing in baking. Buy own-brand.",
        lastUpdated: "2024-07",
      },
    ],
  },
  {
    ingredient: "White Rice Flour",
    savingTip:
      "Asian supermarkets sell white rice flour in 1kg bags for under £1.50. This is the exact same product as branded GF white rice flour. Look in the East/Southeast Asian food aisle in larger Tesco or Sainsbury's.",
    cheapestPricePence: 149,
    mostExpensivePricePence: 399,
    maxSavingPence: 250,
    products: [
      {
        name: "Erawan Rice Flour 400g (Asian food aisle)",
        aisleName: "Asian food aisle",
        supermarket: "tesco",
        pricePence: 149,
        weightG: 400,
        pricePerKgPence: 373,
        url: "https://www.tesco.com",
        isGlutenFree: true,
        gfVerified: true,
        tip: "Pure rice flour. Naturally GF. A fraction of the cost of 'branded GF' rice flour. Look in the Asian foods section.",
        lastUpdated: "2024-07",
      },
      {
        name: "Doves Farm White Rice Flour 1kg",
        aisleName: "Free From aisle",
        supermarket: "sainsburys",
        pricePence: 299,
        weightG: 1000,
        pricePerKgPence: 299,
        url: "https://www.sainsburys.co.uk",
        isGlutenFree: true,
        gfVerified: true,
        lastUpdated: "2024-07",
      },
    ],
  },
];
