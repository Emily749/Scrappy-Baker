# The Scrappy Baker

A GF baking budget engine for the coeliac community. Uses cheap supermarket flour and calculated modifiers to achieve elite texture.

## Features

- **Baking Engine** — select a goal (bread, pizza, pancakes, etc.) and a budget tier. The engine outputs modifiers, step-by-step instructions, and texture cues.
- **Cost Breakdown** — per-bake cost vs store-bought, with monthly savings projection.
- **Price Scanner** — serverless scraper pulls live Tesco prices for key ingredients, merged with static fallback data. Shows which aisle to buy from and where the savings are.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Vercel (deployment)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo in the Vercel dashboard. No environment variables required for core functionality.

## Project structure

```
src/
  app/
    api/
      scrape-prices/route.ts   # Serverless scraper (Tesco + static fallback)
      generate-recipe/route.ts # Recipe API endpoint
    layout.tsx
    page.tsx                   # Main client page
    globals.css
  components/
    GoalSelector.tsx           # Bake goal picker (8 options)
    TierPicker.tsx             # Budget tier selector
    Instructions.tsx           # Step-by-step with texture cues
    CostBreakdown.tsx          # Per-bake cost widget
    PriceComparison.tsx        # Supermarket price scanner UI
  data/
    recipes.ts                 # Full static recipe + modifier database
    prices.ts                  # Static fallback price data
```

## Scraper notes

The `/api/scrape-prices` route attempts to fetch live product data from Tesco's public search. If the scrape fails (network error, rate limit, structure change), it falls back to static data automatically. The API response includes a `meta.source` field indicating whether live data was used.

The `vercel.json` sets a 3600-second CDN cache on the scrape endpoint, so it won't hammer Tesco on every request.

## Extending the recipe database

Add new entries to `src/data/recipes.ts` following the `BakeRecipe` interface. Add the goal to the `BAKE_GOALS` array and the `RECIPES` map. The UI picks it up automatically.
