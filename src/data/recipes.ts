export type BudgetTier = "bare" | "upgraded";

export type BakeGoal =
  | "sandwich-bread"
  | "pizza-base"
  | "pancakes"
  | "chocolate-cake"
  | "shortbread"
  | "muffins"
  | "flatbread"
  | "banana-bread";

export interface Modifier {
  name: string;
  amount: string;
  costPence: number;
  why: string;
  tier: BudgetTier;
}

export interface TextureCue {
  stage: string;
  cue: string;
  warningIfWrong: string;
}

export interface BakeRecipe {
  goal: BakeGoal;
  title: string;
  description: string;
  baseFlourGrams: number;
  baseCostPence: number;
  storeBoughtCostPence: number;
  storeBoughtLabel: string;
  tiers: {
    bare: {
      modifiers: Modifier[];
      steps: string[];
      textureCues: TextureCue[];
      expectedResult: string;
    };
    upgraded: {
      modifiers: Modifier[];
      steps: string[];
      textureCues: TextureCue[];
      expectedResult: string;
    };
  };
}

export const BAKE_GOALS: { value: BakeGoal; label: string; emoji: string; description: string }[] = [
  {
    value: "sandwich-bread",
    label: "Sandwich Bread",
    emoji: "🍞",
    description: "A loaf that doesn't crumble like sand",
  },
  {
    value: "pizza-base",
    label: "Pizza Base",
    emoji: "🍕",
    description: "Crisp edge, chewy centre",
  },
  {
    value: "pancakes",
    label: "Pancakes",
    emoji: "🥞",
    description: "Fluffy, light, no gummy centre",
  },
  {
    value: "chocolate-cake",
    label: "Chocolate Cake",
    emoji: "🎂",
    description: "Moist crumb, not dry and grainy",
  },
  {
    value: "shortbread",
    label: "Shortbread",
    emoji: "🍪",
    description: "Buttery, snap-worthy texture",
  },
  {
    value: "muffins",
    label: "Muffins",
    emoji: "🧁",
    description: "Domed tops, tender inside",
  },
  {
    value: "flatbread",
    label: "Flatbread / Wrap",
    emoji: "🫓",
    description: "Pliable, won't crack when folded",
  },
  {
    value: "banana-bread",
    label: "Banana Bread",
    emoji: "🍌",
    description: "Dense, moist loaf with no gummy streak",
  },
];

export const RECIPES: Record<BakeGoal, BakeRecipe> = {
  "sandwich-bread": {
    goal: "sandwich-bread",
    title: "Budget Sandwich Loaf",
    description:
      "Using the tangzhong method plus an acid boost, cheap supermarket blend flour bakes into a loaf with a soft, sliceable crumb and a shelf life of 3–4 days.",
    baseFlourGrams: 350,
    baseCostPence: 55,
    storeBoughtCostPence: 350,
    storeBoughtLabel: "Genius White Bread Loaf (535g)",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Tangzhong paste (30g flour + 150ml water, cooked)",
            amount: "30g flour removed from base + 150ml water",
            costPence: 5,
            why: "Cooking flour with water gelatinises the starch before baking. The dough absorbs far more water, locking in moisture so cheap starches don't dry out or crumble.",
            tier: "bare",
          },
          {
            name: "White wine vinegar",
            amount: "1 tsp (5ml)",
            costPence: 2,
            why: "Reacts with bicarbonate of soda to create CO2 bubbles inside the dough, giving lift to a flour that otherwise bakes dense.",
            tier: "bare",
          },
          {
            name: "Extra tap water",
            amount: "+40ml beyond what the flour packet says",
            costPence: 0,
            why: "Standard recipes are calibrated for wheat flour. GF blends are thirstier. This extra hydration stops the loaf from tearing at the crust.",
            tier: "bare",
          },
        ],
        steps: [
          "Make the tangzhong first: whisk 30g of your flour with 150ml cold water in a small pan. Heat on medium, stirring constantly, until it turns into a thick, glossy paste (about 3 minutes). Remove from heat and cool to room temperature.",
          "Combine the remaining 320g flour with your yeast, salt, and any oil or egg the base recipe calls for.",
          "Add the cooled tangzhong paste, the vinegar, and the extra 40ml of water. Mix until a thick batter forms — not a kneadable dough.",
          "Pour into a greased 2lb loaf tin. Smooth the top with a wet spatula.",
          "Cover and prove for 60–90 minutes until risen by about 50%.",
          "Bake at 190°C (fan) for 35–40 minutes. Cover with foil at 20 minutes if the top browns too fast.",
          "Cool completely on a wire rack before slicing. At least 1 hour. The crumb sets as it cools.",
        ],
        textureCues: [
          {
            stage: "After mixing",
            cue: "Your dough should look like thick cake batter — pourable but slow. If it looks like wheat bread dough, add 20ml more water.",
            warningIfWrong: "A stiff, kneadable dough will bake into a dense brick. GF batter needs to be wetter than you think.",
          },
          {
            stage: "After proving",
            cue: "The surface should look slightly domed and the mix should jiggle gently when you tap the tin.",
            warningIfWrong: "If it hasn't risen, your yeast may be old. Check the expiry date.",
          },
          {
            stage: "Out of the oven",
            cue: "Tap the bottom of the loaf — it should sound hollow. The crust should feel firm.",
            warningIfWrong: "A soft, spongy bottom means it's underbaked. Return to oven for 8 more minutes.",
          },
        ],
        expectedResult:
          "A sliceable loaf with a soft, slightly open crumb. Will stay fresh 3 days wrapped at room temperature, or slice and freeze immediately.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Tangzhong paste (30g flour + 150ml water, cooked)",
            amount: "30g flour removed from base + 150ml water",
            costPence: 5,
            why: "Same moisture-locking technique as Tier 1 — the single highest-ROI modification you can make.",
            tier: "upgraded",
          },
          {
            name: "Psyllium husk powder",
            amount: "8g (about 1.5 tsp)",
            costPence: 12,
            why: "Psyllium husk forms a gel network that mimics gluten elasticity. The loaf holds its shape when sliced instead of shattering. A 200g bag costs around £3 and lasts 25 loaves.",
            tier: "upgraded",
          },
          {
            name: "Apple cider vinegar",
            amount: "1 tbsp (15ml)",
            costPence: 4,
            why: "Stronger acid reaction than white wine vinegar. Also slightly conditions the flour proteins for a more even crumb.",
            tier: "upgraded",
          },
          {
            name: "Brown sugar",
            amount: "1 tsp (5g)",
            costPence: 1,
            why: "Feeds the yeast for a more consistent rise, and adds a very subtle depth of flavour that cheap white blends lack.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Make the tangzhong: whisk 30g flour with 150ml water, heat on medium stirring constantly until thick and glossy. Cool to room temperature.",
          "In a large bowl, whisk together the remaining 320g flour, psyllium husk, yeast, salt, and brown sugar.",
          "Add the cooled tangzhong, the apple cider vinegar, oil, eggs (if using), and the extra 40ml water. Mix for 2 full minutes — the psyllium needs time to hydrate and form its gel network.",
          "The dough will firm up as you mix. It should look like a very thick, slightly sticky paste — not batter, not dough.",
          "Shape into a loaf tin. Use a wet hand to smooth the surface completely.",
          "Prove covered for 60 minutes. Preheat oven to 200°C (fan) while it proves.",
          "Bake 40–45 minutes. The extra psyllium means it takes slightly longer to set.",
          "Cool for a minimum of 90 minutes before slicing. The psyllium gel needs time to fully set.",
        ],
        textureCues: [
          {
            stage: "After mixing",
            cue: "The dough should be thick and slightly tacky, holding its shape when you scoop it with a spoon. If it's still pourable, add 1 more tsp of psyllium.",
            warningIfWrong: "Too wet and the psyllium hasn't hydrated yet. Wait 2 minutes and stir again.",
          },
          {
            stage: "After proving",
            cue: "A clean, domed rise. The surface may show a few cracks — that's fine. It should hold its shape if you press it gently.",
            warningIfWrong: "Flat or sunken means over-proving. Bake immediately next time.",
          },
          {
            stage: "Out of the oven",
            cue: "Hollow sound on the bottom, firm crust all over. The loaf should feel lighter than it looks.",
            warningIfWrong: "If it feels very heavy, it's underbaked. The psyllium centre is still wet.",
          },
        ],
        expectedResult:
          "A proper sandwich loaf with real chew. Slices cleanly. Stays fresh 4 days. Comparable to a loaf that costs 4x as much.",
      },
    },
  },
  "pizza-base": {
    goal: "pizza-base",
    title: "Crispy-Edge Pizza Base",
    description:
      "A high-hydration, short-rest dough with added starch separation gives a crisp base edge and a chewy, slightly blistered interior.",
    baseFlourGrams: 250,
    baseCostPence: 40,
    storeBoughtCostPence: 250,
    storeBoughtLabel: "Warburtons GF Pizza Base 2-pack",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Cornstarch (replace 25% of base flour)",
            amount: "60g cornstarch, reduce GF blend by 60g",
            costPence: 8,
            why: "Cornstarch gelatinises at a lower temperature than rice-based GF blends. This creates the crispy edge texture before the interior overbakes.",
            tier: "bare",
          },
          {
            name: "Olive oil",
            amount: "2 tbsp (30ml)",
            costPence: 6,
            why: "Fat coats the starch granules, keeping the base pliable before baking and giving it a slight chew.",
            tier: "bare",
          },
          {
            name: "Extra water hydration",
            amount: "+30ml above the flour packet's guide",
            costPence: 0,
            why: "A wetter dough spreads thinner on the pan, which is how you get a crisp base rather than a thick spongy one.",
            tier: "bare",
          },
        ],
        steps: [
          "Combine 190g GF flour blend, 60g cornstarch, yeast, salt, and sugar in a bowl.",
          "Add warm water (according to packet plus the extra 30ml), olive oil, and mix into a wet, sticky dough.",
          "Rest for 30 minutes covered. The starch needs time to hydrate.",
          "Lightly oil a baking tray or pizza stone. Pour the dough onto the tray and press flat with oiled hands — aim for 25–28cm diameter.",
          "Pre-bake the base at 220°C (fan) for 8 minutes before adding any toppings.",
          "Add toppings, return to oven for 10–12 minutes until edges are golden and crisp.",
        ],
        textureCues: [
          {
            stage: "After mixing",
            cue: "The dough should look like thick hummus — spreadable, not pourable. If it tears when you spread it, add a splash more water.",
            warningIfWrong: "Too stiff means it'll bake like a cracker, not a pizza base.",
          },
          {
            stage: "Pre-bake",
            cue: "After 8 minutes the base should look dry on top and slightly golden at the edges. It won't look fully cooked — that's correct.",
            warningIfWrong: "If the edges aren't drying out, your oven isn't hot enough. Increase by 10°C.",
          },
        ],
        expectedResult:
          "Crisp edges, slight chew in the middle. Holds toppings without going soggy if you pre-bake the base first.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Cornstarch (replace 25% of base flour)",
            amount: "60g cornstarch, reduce GF blend by 60g",
            costPence: 8,
            why: "Same crisp-edge effect as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Psyllium husk powder",
            amount: "5g (1 tsp)",
            costPence: 8,
            why: "Lower quantity than bread because you want stretch, not full elasticity. This gives the dough enough structure to be picked up without cracking.",
            tier: "upgraded",
          },
          {
            name: "Olive oil",
            amount: "3 tbsp (45ml)",
            costPence: 9,
            why: "Extra fat creates the chewy, slightly blistered texture of a proper pizza base.",
            tier: "upgraded",
          },
          {
            name: "Apple cider vinegar",
            amount: "1 tsp",
            costPence: 2,
            why: "Slight acidity relaxes the starch structure, making the dough easier to spread without springing back.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Combine 190g GF blend, 60g cornstarch, psyllium husk, yeast, salt, and 1 tsp sugar.",
          "Add warm water (packet guide plus 30ml extra), olive oil, and apple cider vinegar.",
          "Mix for 2 minutes. Rest covered for 45 minutes — psyllium needs this time.",
          "The dough will firm up. Divide into 2 balls for thin bases or use as one for a thicker base.",
          "Press onto an oiled tray with oiled hands. No rolling pin — use your fingers to dimple it into shape.",
          "Pre-bake at 230°C (fan) for 10 minutes.",
          "Top and bake another 10–12 minutes.",
        ],
        textureCues: [
          {
            stage: "After resting",
            cue: "The dough should feel firm and slightly springy. It should peel away from the bowl cleanly.",
            warningIfWrong: "Still wet and sticky after 45 minutes means your psyllium is old or low quality.",
          },
          {
            stage: "Pre-bake result",
            cue: "Edges are visibly golden and the surface has dried out. Small bubbles on the surface are a good sign.",
            warningIfWrong: "No bubbles and pale surface means the oven or base isn't hot enough.",
          },
        ],
        expectedResult:
          "A pizza base you pick up without it flopping. Crisp edge, genuinely chewy centre, holds toppings cleanly.",
      },
    },
  },
  "pancakes": {
    goal: "pancakes",
    title: "Fluffy Stackable Pancakes",
    description:
      "The gummy-centre problem in GF pancakes comes from underdeveloped starch. A short rest plus an acid-soda reaction fixes both texture and rise.",
    baseFlourGrams: 150,
    baseCostPence: 24,
    storeBoughtCostPence: 200,
    storeBoughtLabel: "Marks & Spencer GF Pancake Mix (200g)",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Resting time",
            amount: "10 minutes after mixing",
            costPence: 0,
            why: "Cheap GF flours need time to fully absorb liquid. Skipping this rest is the main reason for gummy centres.",
            tier: "bare",
          },
          {
            name: "White wine vinegar",
            amount: "1 tsp",
            costPence: 1,
            why: "Combined with bicarbonate of soda, this creates CO2 bubbles at the moment of cooking — giving immediate rise on the griddle.",
            tier: "bare",
          },
          {
            name: "Extra egg (or 2 tbsp milk)",
            amount: "1 whole egg",
            costPence: 18,
            why: "Eggs provide protein structure that holds the bubbles inside the pancake instead of letting them escape. Without this, cheap flour pancakes deflate.",
            tier: "bare",
          },
        ],
        steps: [
          "Whisk 150g flour, 1 tsp baking powder, ½ tsp bicarbonate of soda, and a pinch of salt.",
          "In a separate bowl, whisk 1 egg, 200ml milk, 1 tsp vinegar, and 1 tbsp oil.",
          "Pour wet into dry and mix until just combined. A few lumps are fine.",
          "Rest for 10 minutes. Do not stir again after resting.",
          "Heat a non-stick pan on medium-low. Lightly oil it.",
          "Pour 3 tbsp of batter per pancake. Cook until bubbles form and the edges look dry (about 2 minutes), then flip once.",
          "Cook the other side for 90 seconds. Do not press down on the pancake.",
        ],
        textureCues: [
          {
            stage: "After resting",
            cue: "The batter should have thickened slightly and look slightly airy on the surface. If it looks identical to when you mixed it, rest 5 more minutes.",
            warningIfWrong: "Unrested batter pours flat and bakes gummy.",
          },
          {
            stage: "On the griddle",
            cue: "Bubbles should appear across the whole surface within 90 seconds on medium heat. If they appear only in the middle, the pan is too cool.",
            warningIfWrong: "Edges that stay shiny and wet after 2 minutes mean the heat is too low.",
          },
        ],
        expectedResult: "Light, fluffy pancakes with no gummy centre. Stack well and stay soft for 10 minutes off the heat.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Resting time",
            amount: "15 minutes",
            costPence: 0,
            why: "Longer rest with psyllium gives a notably better texture.",
            tier: "upgraded",
          },
          {
            name: "Psyllium husk powder",
            amount: "3g (½ tsp)",
            costPence: 5,
            why: "A small amount gives the batter enough structure to create a proper stack with clean edges, not ragged crumbling sides.",
            tier: "upgraded",
          },
          {
            name: "Apple cider vinegar",
            amount: "1 tsp",
            costPence: 2,
            why: "Reacts with bicarbonate of soda for maximum rise, and the slight acid tang balances sweet toppings.",
            tier: "upgraded",
          },
          {
            name: "Brown sugar",
            amount: "1 tbsp",
            costPence: 1,
            why: "Caramelises on the pan surface, giving the pancakes a golden colour and a slight crisp edge.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Whisk 150g flour, psyllium husk, 1 tsp baking powder, ½ tsp bicarbonate of soda, 1 tbsp brown sugar, and a pinch of salt.",
          "Whisk 2 eggs, 200ml milk, 1 tsp apple cider vinegar, 2 tbsp oil.",
          "Combine wet and dry until just mixed. Rest covered for 15 minutes.",
          "Heat pan on medium. Oil lightly.",
          "Pour 3 tbsp per pancake. Wait until bubbles form across the full surface and edges look set.",
          "Flip once. Cook 90 seconds. Do not press.",
          "Keep finished pancakes in a warm oven (100°C) on a wire rack while you cook the rest.",
        ],
        textureCues: [
          {
            stage: "After resting",
            cue: "The batter should be noticeably thicker than when you mixed it, and slightly domed in the bowl. You should be able to drop it from a spoon rather than pour it.",
            warningIfWrong: "Still pourable like water means psyllium hasn't activated. Rest 5 more minutes.",
          },
          {
            stage: "On the griddle",
            cue: "The pancake edges should lift cleanly off the pan when it's time to flip. A slight golden edge visible from the side confirms it's ready.",
            warningIfWrong: "Sticking to the pan means either heat is too high or the pan isn't seasoned. Turn down and re-oil.",
          },
        ],
        expectedResult:
          "Tall, fluffy, stackable pancakes with clean edges and a golden crust. Better than most restaurant GF pancakes.",
      },
    },
  },
  "chocolate-cake": {
    goal: "chocolate-cake",
    title: "Moist Chocolate Cake",
    description:
      "Budget GF flour bakes dry and grainy in cakes. Hot liquid bloom plus an oil-heavy formula keeps the crumb moist for days.",
    baseFlourGrams: 200,
    baseCostPence: 32,
    storeBoughtCostPence: 450,
    storeBoughtLabel: "Waitrose GF Chocolate Cake (420g)",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Hot coffee or hot water bloom",
            amount: "100ml boiling water poured over cocoa powder first",
            costPence: 2,
            why: "Blooming cocoa in hot water intensifies the chocolate flavour and dissolves the starch granules before they hit the oven. The cake bakes darker and more moist.",
            tier: "bare",
          },
          {
            name: "Neutral oil instead of butter",
            amount: "100ml vegetable oil",
            costPence: 12,
            why: "Butter is solid at room temperature, which makes cakes drier and harder as they cool. Oil stays liquid and keeps the crumb moist for 3 days.",
            tier: "bare",
          },
          {
            name: "White wine vinegar",
            amount: "1 tsp",
            costPence: 1,
            why: "Reacts with bicarbonate of soda to give lift. Also reacts slightly with cocoa to deepen the chocolate colour.",
            tier: "bare",
          },
        ],
        steps: [
          "Preheat oven to 180°C (fan). Grease and line a 20cm round tin.",
          "Bloom the cocoa: whisk 40g cocoa powder with 100ml boiling water until smooth. Set aside.",
          "Whisk together 200g GF flour, 200g sugar, 1 tsp baking powder, ½ tsp bicarbonate of soda, ½ tsp salt.",
          "In another bowl, whisk 2 eggs, 100ml oil, 100ml milk, 1 tsp vinegar, and the cooled cocoa bloom.",
          "Pour wet into dry and whisk until smooth.",
          "Pour into the tin and bake for 30–35 minutes.",
          "Cool in the tin for 15 minutes, then turn out and cool fully.",
        ],
        textureCues: [
          {
            stage: "Batter",
            cue: "Should look like smooth, pourable chocolate milk — quite thin. This is correct. Do not add more flour.",
            warningIfWrong: "Thick, stiff batter will bake dry and grainy.",
          },
          {
            stage: "Bake check",
            cue: "At 30 minutes, a skewer inserted in the centre should come out with a few moist crumbs attached, not wet batter.",
            warningIfWrong: "Wet batter on the skewer at 35 minutes means your oven runs cold. Add 5 more minutes and check again.",
          },
        ],
        expectedResult:
          "A dense, moist chocolate cake that stays soft for 3 days. Not airy like a sponge — more like a fudgy American-style cake.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Hot coffee bloom",
            amount: "100ml hot strong coffee over 40g cocoa",
            costPence: 5,
            why: "Coffee amplifies chocolate flavour without making the cake taste of coffee.",
            tier: "upgraded",
          },
          {
            name: "Vegetable oil",
            amount: "120ml",
            costPence: 14,
            why: "Extra oil compensates for the moisture-absorbing tendency of GF blends.",
            tier: "upgraded",
          },
          {
            name: "Apple cider vinegar",
            amount: "1 tbsp",
            costPence: 3,
            why: "More acid means a stronger rise and a slightly open, tender crumb.",
            tier: "upgraded",
          },
          {
            name: "Brown sugar (replace half of white)",
            amount: "100g brown sugar + 100g white sugar",
            costPence: 8,
            why: "Brown sugar's molasses content adds moisture retention and a deeper caramel note.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Preheat oven to 175°C (fan). Grease and line two 20cm tins for a layer cake.",
          "Bloom cocoa with 100ml hot strong coffee. Cool for 5 minutes.",
          "Whisk 200g GF flour, 100g white sugar, 100g brown sugar, 1 tsp baking powder, ½ tsp bicarb, ½ tsp salt.",
          "Whisk 3 eggs, 120ml oil, 100ml milk or buttermilk, 1 tbsp apple cider vinegar, cooled cocoa bloom.",
          "Combine and whisk smooth. Divide between tins.",
          "Bake 28–32 minutes. The tins will be more shallow so they bake faster.",
          "Cool completely before frosting.",
        ],
        textureCues: [
          {
            stage: "Batter",
            cue: "Very thin and dark. It looks like it won't set but the eggs and starch will do the work. Trust it.",
            warningIfWrong: "Adding more flour at this stage ruins the moist crumb. Do not adjust.",
          },
          {
            stage: "Skewer test",
            cue: "A few moist crumbs on the skewer is perfect. Completely clean skewer means the cake is slightly overbaked.",
            warningIfWrong: "Overbaked GF cake goes from moist to dry very fast. Pull it slightly earlier than you think.",
          },
        ],
        expectedResult:
          "A rich, deeply moist two-layer cake. The crumb is tender and stays moist for 4 days. No detectable 'GF' flavour or graininess.",
      },
    },
  },
  "shortbread": {
    goal: "shortbread",
    title: "Buttery Snap Shortbread",
    description:
      "The key to GF shortbread is cold fat and minimal liquid. Cheap flour blends work beautifully here because shortbread doesn't need structure.",
    baseFlourGrams: 200,
    baseCostPence: 32,
    storeBoughtCostPence: 280,
    storeBoughtLabel: "Schar GF Shortbread (200g)",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Cold butter (not room temperature)",
            amount: "100g cold butter, cubed",
            costPence: 60,
            why: "Cold fat coats the starch granules before they can absorb water. This is the entire secret to the crumbly, snapping texture.",
            tier: "bare",
          },
          {
            name: "Extra icing sugar (replace caster with icing sugar)",
            amount: "60g icing sugar",
            costPence: 8,
            why: "Icing sugar has cornstarch mixed in, which further softens the crumb and reduces the grainy texture from cheap GF flour.",
            tier: "bare",
          },
          {
            name: "Fridge rest",
            amount: "30 minutes cold rest before baking",
            costPence: 0,
            why: "The cold rest re-solidifies the fat and relaxes any gluten-mimicking starch chains. Shortbread baked straight from warm hands spreads and loses its shape.",
            tier: "bare",
          },
        ],
        steps: [
          "Cube 100g cold butter. Keep it cold.",
          "In a bowl, rub the cold butter into 200g GF flour and 60g icing sugar until it resembles breadcrumbs.",
          "Press together into a dough using your hands. If it won't come together, add ½ tsp cold water.",
          "Roll to 8mm thickness on a lightly floured surface.",
          "Cut into fingers or rounds. Place on a lined baking tray.",
          "Refrigerate the tray for 30 minutes.",
          "Bake at 160°C (fan) for 16–20 minutes until just pale gold at the edges. Do not let them brown.",
          "Cool on the tray for 10 minutes before moving. They firm up as they cool.",
        ],
        textureCues: [
          {
            stage: "Dough",
            cue: "The dough should barely hold together when pressed. If it feels smooth and warm, your butter has melted too much. Refrigerate the dough for 15 minutes before pressing.",
            warningIfWrong: "Warm, smooth dough bakes into flat, hard biscuits with no snap.",
          },
          {
            stage: "Out of the oven",
            cue: "They will look too pale and feel soft. This is correct. They set hard as they cool.",
            warningIfWrong: "Fully golden shortbread in the oven will be rock hard and dry once cooled.",
          },
        ],
        expectedResult: "Buttery, pale shortbread with a clean snap. No graininess. Keeps for 1 week in an airtight tin.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Cold butter",
            amount: "100g cold butter",
            costPence: 60,
            why: "Same critical technique as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Icing sugar",
            amount: "60g",
            costPence: 8,
            why: "Same cornstarch benefit as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Rice flour (replace 30% of GF blend)",
            amount: "60g white rice flour, reduce GF blend to 140g",
            costPence: 10,
            why: "Plain white rice flour is naturally very fine and creates a smoother, less detectable texture in shortbread. It's also cheaper per gram than most branded GF blends.",
            tier: "upgraded",
          },
          {
            name: "Vanilla bean paste or extract",
            amount: "½ tsp",
            costPence: 5,
            why: "Vanilla rounds off the slightly starchy aftertaste that cheap GF blends leave in plain biscuits.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Cube 100g cold butter.",
          "Mix 140g GF blend, 60g rice flour, 60g icing sugar, and ½ tsp vanilla.",
          "Rub in cold butter until breadcrumb texture.",
          "Press into dough. Wrap in cling film. Refrigerate 30 minutes.",
          "Roll to 8mm. Cut shapes. Return to fridge on the tray for 15 more minutes.",
          "Bake at 155°C (fan) for 18–22 minutes. Very pale gold.",
          "Cool completely on the tray.",
        ],
        textureCues: [
          {
            stage: "After fridge rest",
            cue: "The dough should feel firm and slightly resistant. It should cut cleanly with a cutter without cracking at the edges.",
            warningIfWrong: "Cracking at the edges when cutting means the dough is too cold. Rest at room temperature for 3 minutes.",
          },
          {
            stage: "Cooling",
            cue: "Press one gently after 5 minutes. It should feel firm but not hard. Fully snap-hard in 15 minutes.",
            warningIfWrong: "Still soft after 15 minutes means underbaked. Return to oven for 4 minutes.",
          },
        ],
        expectedResult:
          "Noticeably smoother texture than Tier 1. The vanilla eliminates any detectable GF flavour. A genuinely impressive biscuit.",
      },
    },
  },
  "muffins": {
    goal: "muffins",
    title: "Domed Muffins",
    description:
      "High oven temperature plus cold batter is the trick to domed muffin tops. Cheap GF flour works perfectly here.",
    baseFlourGrams: 250,
    baseCostPence: 40,
    storeBoughtCostPence: 320,
    storeBoughtLabel: "Waitrose GF Blueberry Muffins 4-pack",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "High-heat start",
            amount: "220°C for first 5 minutes, then reduce to 180°C",
            costPence: 0,
            why: "The shock of high heat causes rapid steam expansion in the batter, pushing the top up before the crust sets. This is entirely free and the single biggest improvement for muffin tops.",
            tier: "bare",
          },
          {
            name: "Cold batter (rest in fridge 30 min)",
            amount: "30 minutes refrigeration after mixing",
            costPence: 0,
            why: "Cold batter hitting a hot oven creates a stronger steam burst. Room-temperature batter gives a flat top.",
            tier: "bare",
          },
          {
            name: "Extra baking powder",
            amount: "+½ tsp beyond standard recipe",
            costPence: 1,
            why: "GF flours need more leavening than wheat. The standard amount bakes flat.",
            tier: "bare",
          },
        ],
        steps: [
          "Mix dry ingredients: 250g GF flour, 150g sugar, 2 tsp baking powder (not the standard 1.5), ½ tsp bicarb, ½ tsp salt.",
          "Whisk wet: 2 eggs, 120ml oil, 150ml milk, 1 tsp vanilla.",
          "Fold wet into dry until just combined. Do not overmix.",
          "Add any fruit or mix-ins. Fold gently.",
          "Fill muffin cases to the very top — GF doesn't rise as much so you need more batter.",
          "Refrigerate the filled tin for 30 minutes.",
          "Preheat oven to 220°C. Bake 5 minutes at 220°C, then reduce to 180°C without opening the door.",
          "Bake a further 15–18 minutes. Check with a skewer.",
        ],
        textureCues: [
          {
            stage: "Batter",
            cue: "Thick and slightly lumpy. Lumps are fine — overmixing activates the starch wrong and gives a tough muffin.",
            warningIfWrong: "Smooth, over-mixed batter bakes dense with no dome.",
          },
          {
            stage: "At the 5-minute mark",
            cue: "The tops should already be visibly rising and beginning to crack. If not, your oven isn't up to temperature yet.",
            warningIfWrong: "Flat tops at 5 minutes means the oven was too cool. Let it preheat longer next time — 20 minutes, not 10.",
          },
        ],
        expectedResult: "Domed muffins with slightly cracked tops and a moist interior. The classic muffin look for almost nothing.",
      },
      upgraded: {
        modifiers: [
          {
            name: "High-heat start",
            amount: "220°C for first 5 minutes",
            costPence: 0,
            why: "Same technique as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Cold batter rest",
            amount: "30 minutes in fridge",
            costPence: 0,
            why: "Same technique as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Extra baking powder",
            amount: "+½ tsp",
            costPence: 1,
            why: "Same as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Brown sugar (half-and-half)",
            amount: "75g white + 75g brown",
            costPence: 6,
            why: "Brown sugar retains moisture in the crumb for longer. Muffins stay soft for 3 days instead of going stale overnight.",
            tier: "upgraded",
          },
          {
            name: "Soured milk (add lemon juice to milk)",
            amount: "150ml milk + 1 tsp lemon juice, rest 5 min",
            costPence: 2,
            why: "Homemade buttermilk reacts with bicarbonate of soda for extra tenderness. Costs almost nothing.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Make soured milk: 150ml milk plus 1 tsp lemon juice. Rest 5 minutes until slightly curdled.",
          "Mix dry: 250g GF flour, 75g white sugar, 75g brown sugar, 2 tsp baking powder, ½ tsp bicarb, ½ tsp salt.",
          "Whisk wet: 2 eggs, 120ml oil, the soured milk, 1 tsp vanilla.",
          "Fold wet into dry. Fold in fruit or extras.",
          "Fill cases to the top. Refrigerate filled tin 30 minutes.",
          "Bake: 220°C for 5 minutes, reduce to 180°C, bake 15–18 more minutes.",
        ],
        textureCues: [
          {
            stage: "Soured milk",
            cue: "After 5 minutes the milk should look slightly separated or curdled. This is exactly what you want.",
            warningIfWrong: "If the milk looks completely unchanged after 5 minutes, add another ½ tsp lemon juice.",
          },
          {
            stage: "Out of the oven",
            cue: "Tops should be cracked and golden brown. The cracks are the sign of a successful oven-spring — not a fault.",
            warningIfWrong: "Pale, flat, smooth tops mean no oven-spring happened. Check oven temperature calibration.",
          },
        ],
        expectedResult:
          "Tall, domed, slightly cracked muffins with a tender, moist crumb. Stays soft for 3 days. Better than most café GF muffins.",
      },
    },
  },
  "flatbread": {
    goal: "flatbread",
    title: "Pliable Flatbread / Wrap",
    description:
      "GF flatbreads crack because they have no elastic network. A psyllium husk gel or a cornstarch-fat combo gives the dough flexibility.",
    baseFlourGrams: 200,
    baseCostPence: 32,
    storeBoughtCostPence: 220,
    storeBoughtLabel: "BFree GF Wraps 4-pack",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "High oil content",
            amount: "3 tbsp (45ml) olive or vegetable oil",
            costPence: 7,
            why: "Fat lubricates the starch granules, allowing them to slide past each other instead of snapping when the flatbread is folded.",
            tier: "bare",
          },
          {
            name: "Very hot pan",
            amount: "Dry pan, maximum heat, 90 seconds per side",
            costPence: 0,
            why: "Quick cooking on maximum heat creates a flexible, slightly charred surface. Long cooking on low heat dries the flatbread out and makes it crack.",
            tier: "bare",
          },
          {
            name: "Warm storage",
            amount: "Stack under a clean tea towel immediately off the heat",
            costPence: 0,
            why: "Steam trapped under the towel keeps the flatbreads pliable. Cold flatbreads crack. Keep them warm until serving.",
            tier: "bare",
          },
        ],
        steps: [
          "Mix 200g GF flour, ½ tsp salt, ½ tsp baking powder.",
          "Add 45ml oil and 120ml warm water. Mix into a dough. Add water 1 tbsp at a time if needed.",
          "Divide into 4 balls. Press each ball between two sheets of baking paper.",
          "Roll as thin as possible — 2–3mm. Thinner is more pliable.",
          "Heat a dry pan or skillet to maximum heat. No oil.",
          "Cook each flatbread 90 seconds per side. Small charred spots are correct.",
          "Stack under a tea towel immediately. Serve warm.",
        ],
        textureCues: [
          {
            stage: "Dough",
            cue: "Should feel like soft Play-Doh. Smooth and slightly tacky, not sticky. Presses flat easily without cracking.",
            warningIfWrong: "Cracking when pressed means not enough water or oil. Add 1 tbsp more of each.",
          },
          {
            stage: "On the pan",
            cue: "Bubbles should form and the surface should look dry within 60 seconds. If not, increase the heat.",
            warningIfWrong: "No bubbles at 90 seconds means the pan is too cool and the flatbread will dry out before cooking through.",
          },
        ],
        expectedResult: "Soft, pliable flatbreads you fill and fold without cracking. Best eaten within 20 minutes of cooking.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Psyllium husk powder",
            amount: "6g (1 heaped tsp)",
            costPence: 10,
            why: "This creates a true elastic network that lets you fold the flatbread in half, wrap it around filling, and not have it crack at all.",
            tier: "upgraded",
          },
          {
            name: "Warm water rest after mixing",
            amount: "10 minutes rest covered",
            costPence: 0,
            why: "Psyllium needs time to absorb water and form its gel network. Skip this and the dough tears when rolled.",
            tier: "upgraded",
          },
          {
            name: "High oil content",
            amount: "45ml oil",
            costPence: 7,
            why: "Same as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Warm storage",
            amount: "Stack under tea towel",
            costPence: 0,
            why: "Same as Tier 1.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Mix 200g GF flour, 6g psyllium husk, ½ tsp salt, ½ tsp baking powder.",
          "Add 45ml oil and 150ml warm water. Mix well for 2 minutes.",
          "Rest covered for 10 minutes.",
          "Divide into 4 balls. Roll very thin between baking paper — aim for 2mm.",
          "Cook on a very hot dry pan, 90 seconds per side.",
          "Stack under a tea towel immediately.",
        ],
        textureCues: [
          {
            stage: "After rest",
            cue: "The dough should feel firmer than when you mixed it and should roll without cracking at the edges.",
            warningIfWrong: "Still cracking at the edges after rolling means more water is needed. Add 1 tbsp and re-rest 5 minutes.",
          },
          {
            stage: "After cooking",
            cue: "Should be pliable enough to fold in half without cracking immediately off the pan.",
            warningIfWrong: "Cracking when folded means either overcooked or psyllium wasn't enough. Try 1 tsp more psyllium next batch.",
          },
        ],
        expectedResult:
          "A wrap you fill and fold properly. Holds together around heavy fillings without cracking. Genuinely comparable to store-bought GF wraps.",
      },
    },
  },
  "banana-bread": {
    goal: "banana-bread",
    title: "Dense Moist Banana Bread",
    description:
      "The gummy streak in GF banana bread comes from the banana's moisture hitting underdeveloped starch. Low and slow baking fixes it.",
    baseFlourGrams: 200,
    baseCostPence: 32,
    storeBoughtCostPence: 380,
    storeBoughtLabel: "M&S GF Banana Loaf (400g)",
    tiers: {
      bare: {
        modifiers: [
          {
            name: "Very overripe bananas (black-skinned)",
            amount: "3 large blackened bananas",
            costPence: 0,
            why: "Black-skinned bananas have fully converted their starch to sugar, making them much sweeter and wetter. This compensates for cheap flour's tendency to bake dry. Free from the fruit bowl.",
            tier: "bare",
          },
          {
            name: "Low-slow baking",
            amount: "160°C (fan) for 55–65 minutes",
            costPence: 0,
            why: "High heat bakes the outside before the gummy banana-starch mixture in the centre has a chance to set. Low-slow gives the interior time to fully cook.",
            tier: "bare",
          },
          {
            name: "Oil instead of butter",
            amount: "80ml neutral oil",
            costPence: 9,
            why: "Oil stays liquid and moist. Butter cools hard and makes the crumb slightly waxy after a day.",
            tier: "bare",
          },
        ],
        steps: [
          "Preheat oven to 160°C (fan). Grease a 2lb loaf tin and line the base.",
          "Mash 3 blackened bananas until completely smooth. No lumps.",
          "Whisk in 80ml oil, 2 eggs, and 150g sugar.",
          "Fold in 200g GF flour, 1 tsp baking powder, ½ tsp bicarb, ½ tsp salt, 1 tsp cinnamon.",
          "Mix until just combined. Batter will be very wet and heavy.",
          "Pour into tin. Bake at 160°C for 55–65 minutes.",
          "Test with a skewer at 55 minutes. A few moist crumbs is correct. Wet batter is not.",
          "Cool in the tin for 20 minutes before turning out.",
        ],
        textureCues: [
          {
            stage: "Batter",
            cue: "Very wet and heavy, almost like a thick porridge. This is correct for banana bread. It will set in the oven.",
            warningIfWrong: "Adding flour to stiffen the batter causes the gummy streak. Leave it wet.",
          },
          {
            stage: "Skewer test at 55 min",
            cue: "Skewer comes out with a few moist crumbs. The top should have a deep brown crust that has cracked slightly.",
            warningIfWrong: "Wet batter on the skewer at 55 minutes means it needs more time. Check every 5 minutes.",
          },
        ],
        expectedResult: "Dense, deeply moist banana bread with no gummy streak. Stays moist for 4 days. Better the next day than fresh.",
      },
      upgraded: {
        modifiers: [
          {
            name: "Blackened bananas",
            amount: "3 large",
            costPence: 0,
            why: "Same as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Low-slow bake",
            amount: "160°C for 60–70 minutes",
            costPence: 0,
            why: "Same as Tier 1.",
            tier: "upgraded",
          },
          {
            name: "Oil",
            amount: "100ml neutral oil",
            costPence: 11,
            why: "Extra oil for extra moisture.",
            tier: "upgraded",
          },
          {
            name: "Brown sugar",
            amount: "150g light brown sugar",
            costPence: 9,
            why: "Brown sugar plus blackened banana creates a deep, caramel-forward flavour and retains moisture longer.",
            tier: "upgraded",
          },
          {
            name: "Greek yoghurt or sour cream",
            amount: "75g",
            costPence: 15,
            why: "The acid in yoghurt reacts with bicarb and adds a subtle tang that balances the sweetness. Also adds protein structure to prevent the gummy streak.",
            tier: "upgraded",
          },
        ],
        steps: [
          "Preheat oven to 160°C (fan). Grease and line a 2lb tin.",
          "Mash 3 black bananas until smooth.",
          "Whisk in 100ml oil, 2 eggs, 75g yoghurt, 150g brown sugar, 1 tsp vanilla.",
          "Fold in 200g GF flour, 1 tsp baking powder, ½ tsp bicarb, ½ tsp salt, 1 tsp cinnamon.",
          "Pour into tin.",
          "Optional: sprinkle 1 tbsp brown sugar on top before baking for a crust.",
          "Bake 60–70 minutes at 160°C.",
          "Cool in tin 20 minutes before turning out.",
        ],
        textureCues: [
          {
            stage: "Batter",
            cue: "Heavy, wet, dark brown from the black bananas and brown sugar. Slightly glossy from the yoghurt. Trust it.",
            warningIfWrong: "Do not adjust the batter. Any flour addition at this stage causes the gummy streak.",
          },
          {
            stage: "Top crust",
            cue: "After 60 minutes, the top should have a deep mahogany crust with a full-length crack. This crack is the sign it's risen properly.",
            warningIfWrong: "No crack at 60 minutes means the oven is running cold. Increase to 170°C and give it 10 more minutes.",
          },
        ],
        expectedResult:
          "A deeply dark, intensely flavoured banana bread with a caramel crust. Noticeably richer than Tier 1. Keeps moist for 5 days.",
      },
    },
  },
};
