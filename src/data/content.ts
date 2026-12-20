import { sanitizeContentCard } from "../utils/publicCopy";

export const goalCards = [
  { slug: "digestive-traditions", title: "Digestive Traditions" },
  { slug: "evening-teas", title: "Evening Teas" },
  { slug: "seasonal-kitchen-ideas", title: "Seasonal Kitchen Ideas" },
  { slug: "warming-foods", title: "Warming Foods" },
  { slug: "beauty-foods", title: "Beauty Foods" },
  { slug: "balanced-pantry-habits", title: "Balanced Pantry Habits" },
];

const rawBasicsCards = [
  {
    slug: "what-is-traditional-herb-theory",
    title: "What Is Traditional Herb Theory?",
    text: "A kitchen reader's guide to warming, cooling, nature, flavor, movement, and pairing vocabulary in traditional herb writing.",
  },
  {
    slug: "what-does-qi-mean",
    title: "What Does Qi Mean?",
    text: "A kitchen reader's guide to qi—how it describes movement, warmth, direction, and flow in recipes and herb notes.",
  },
  {
    slug: "warming-vs-cooling-foods",
    title: "Warming vs Cooling Foods",
    text: "A plain-English guide to warming and cooling foods, with ingredient examples, cooking-method cues, and seasonal menu notes.",
  },
  {
    slug: "what-is-dampness",
    title: "What Is Dampness?",
    text: "A plain-English guide to Dampness in traditional food writing—heaviness, stickiness, and the aromatics and methods that balance it.",
  },
  {
    slug: "what-is-yin-and-yang",
    title: "What Is Yin and Yang?",
    text: "A kitchen reading of Yin and Yang as paired qualities—cool and warm, soft and crisp, still and lively—in traditional food writing.",
  },
  {
    slug: "what-does-blood-mean",
    title: "What Does Blood Mean in Traditional Herb Writing?",
    text: "A plain-English guide to \"blood\" (xue) as traditional kitchen language: nourishment, moisture, movement, and containment.",
  },
  {
    slug: "what-is-qi-stagnation",
    title: "What Is Qi Stagnation?",
    text: "A plain-English guide to \"qi stagnation\"—stuck flow, and the aromatic peels, mints, and preparations that express movement.",
  },
  {
    slug: "fresh-ginger-vs-dried-ginger",
    title: "Fresh Ginger vs Dried Ginger",
    text: "A kitchen comparison of fresh and dried ginger: flavor, aroma, heat, texture, and when each form works best.",
  },
  {
    slug: "what-are-the-five-flavors",
    title: "What Are the Five Flavors?",
    text: "A plain-English guide to the Five Flavors—pungent, sweet, sour, bitter, salty—as a cook's map for contrast and balance.",
  },
  {
    slug: "ginseng-vs-american-ginseng",
    title: "Asian Ginseng vs American Ginseng",
    text: "A cook's comparison of Asian ginseng (warm) and American ginseng (cool): flavor, forms, and kitchen uses.",
  },
  {
    slug: "goji-berry-vs-jujube",
    title: "Goji Berry vs Jujube",
    text: "A clear kitchen comparison of goji berries (wolfberries) and jujubes (red dates): flavor, texture, timing, and how each shapes soups, congee, and tea infusions.",
  },
  {
    slug: "what-does-clear-heat-mean",
    title: "What Does Clear Heat Mean?",
    text: "A plain-English guide to \"clear heat\" in traditional Chinese food writing: cooling, clarifying ingredients, flavor cues, and the techniques that express it.",
  },
  {
    slug: "what-does-tonify-mean",
    title: "What Does Tonify Mean?",
    text: "A kitchen-language guide to \"tonify\" (补, bǔ): how it signals building, replenishing dishes, the four tonify phrases, and the forms and textures they point to.",
  },
  {
    slug: "four-natures-of-food",
    title: "The Four Natures of Food",
    text: "A plain-English guide to the \"four natures\" (temperature) of food in Chinese food writing: cold, cool, neutral, warm, and hot—and how cooks use them.",
  },
  {
    slug: "what-does-moisten-dryness-mean",
    title: "What Does Moisten Dryness Mean?",
    text: "A plain-English guide to \"moisten dryness\" in traditional food writing: juicy, tender ingredients and soft, humid cooking to balance dry air and dry-heat techniques.",
  },
  {
    slug: "what-is-spleen-qi",
    title: "What Is Spleen Qi?",
    text: "A plain-English guide to \"Spleen Qi\" in traditional food writing: the transforming, distributing, and steadying \"engine\" behind everyday nourishment.",
  },
  {
    slug: "what-does-spleen-mean",
    title: "What Does Spleen Mean in Traditional Herb Writing?",
    text: "A plain-English guide to \"Spleen\" as kitchen language: the cook-and-carry rhythm of transforming meals, moving moisture, and the flavors and methods that support it.",
  },
  {
    slug: "what-does-liver-mean",
    title: "What Does Liver Mean in Traditional Herb Writing?",
    text: "A food-writing guide to \"Liver\" in traditional herb language: movement, smooth flow, stored blood, spring energy, and the moderating edge of sour flavor.",
  },
  {
    slug: "what-does-yin-deficiency-mean",
    title: "What Does Yin Deficiency Mean?",
    text: "A food-writing guide to \"Yin Deficiency\": the cooling, moistening, substantial side running low, and the moist, gentle cooking that replenishes it.",
  },
  {
    slug: "what-does-shen-mean",
    title: "What Does Shen Mean in Traditional Herb Writing?",
    text: "A plain-English guide to \"shen\" in traditional herb and tea writing: presence, composure, and the settled brightness framed by gentle ingredients and evening preparations.",
  },
  {
    slug: "what-does-jing-mean",
    title: "What Does Jing Mean in Traditional Herb Writing?",
        text: "A plain-English guide to jing (essence) in traditional herb writing: deep reserve, density, and the long, gentle cooking that evokes it.",
  },
  {
    slug: "what-does-channel-entry-mean",
    title: "What Does Channel Entry Mean?",
        text: "A plain-English guide to channel entry in traditional herb writing: a map label for pairing, flavor, and preparation logic—not a literal organ claim.",
  },
  {
    slug: "what-is-food-stagnation",
    title: "What Is Food Stagnation?",
        text: "A plain-English guide to food stagnation in traditional food writing: the post-meal, overfull feeling described with kitchen metaphors.",
  },
  {
    slug: "what-does-nourish-blood-mean",
    title: "What Does Nourish Blood Mean?",
        text: "A plain-English guide to nourish blood in traditional food writing: the soft, building, moistening style signaled by dark, gently simmered dishes.",
  },
  {
    slug: "what-is-damp-heat",
    title: "What Is Damp Heat?",
        text: "A plain-English guide to damp-heat (shi re): the compound flavor-and-weather idea of sticky heaviness plus active warmth.",
  },
  {
    slug: "chen-pi-vs-hawthorn-berry",
    title: "Chen Pi vs Hawthorn Berry",
        text: "A kitchen-focused comparison of chen pi (aged tangerine peel) and hawthorn berry—one lifts and perfumes, the other refreshes and rounds.",
  },
  {
    slug: "reishi-vs-cordyceps",
    title: "Reishi vs Cordyceps",
        text: "A cook's guide comparing reishi and cordyceps: one anchors with bitter backbone, the other lifts with delicate savory sweetness.",
  },
  {
    slug: "chen-pi-tea-recipe-faq",
    title: "Chen Pi Tea Recipe FAQ",
        text: "A question-led guide to making chen pi tea at home: ratios, simmer time, flavor map, and the optional ginger or hawthorn add-ins.",
  },
  {
    slug: "poria-vs-jobs-tears",
    title: "Poria vs Job's Tears",
        text: "A kitchen-side comparison of poria (fu ling) and job's tears (yi yi ren): fungus versus grain, and how each sits in a bowl.",
  },
  {
    slug: "chrysanthemum-vs-mint",
    title: "Chrysanthemum vs Mint",
        text: "How two cooling tea herbs differ: chrysanthemum reads floral and round; mint lands brisk and aromatic.",
  },
  {
    slug: "goji-berry-tea-vs-goji-berry-porridge",
    title: "Goji Berry Tea vs Goji Berry Porridge",
        text: "A cook's comparison of goji berry tea and goji berry porridge: one is a light, bright infusion; the other turns the fruit soft and jammy in a spoonable grain base.",
  },
  {
    slug: "what-does-astringent-mean",
    title: "What Does Astringent Mean?",
        text: "A plain-English guide to astringent in food writing: the drying, puckering sensation of over-steeped tea or tannic wine, and the traditional sè (涩) sense of tightening and retaining.",
  },
  {
    slug: "what-does-harmonizing-mean",
    title: "What Does Harmonizing Mean?",
        text: "A plain-English guide to harmonizing in traditional food writing: an ingredient's coordinating job that helps a blend play well together.",
  },
  {
    slug: "mulberry-fruit-vs-goji-berry",
    title: "Mulberry Fruit vs Goji Berry",
        text: "A kitchen comparison of mulberry fruit and goji berry: goji reads bright and tidy; mulberry reads plush, jammy, and softly sweet.",
  },
  {
    slug: "chinese-pantry-starter-kit",
    title: "The Chinese Pantry Starter Kit",
        text: "A starter kit of ten classic dried Chinese pantry ingredients: what to buy first, how to soak and simmer, and how they pair in everyday cooking.",
  },
  {
    slug: "simple-herbal-tea-routine",
    title: "How to Build a Simple Herbal Tea Routine",
        text: "A plain-English guide to building a simple herbal tea routine from whole dried botanicals, hot water, and a cup you like.",
  },
  {
    slug: "what-is-blood-deficiency",
    title: "What Is Blood Deficiency?",
        text: "A plain-English guide to blood deficiency (xue xu) in traditional food writing: thin, insufficient nourishment described as a kitchen idea, not a lab value.",
  },
  {
    slug: "what-is-phlegm",
    title: "What Is Phlegm in Traditional Wellness?",
        text: "A plain-English guide to phlegm (tán) in traditional food writing: moisture that has thickened and clogged, and the drying, moving foods chosen to balance it.",
  },
  {
    slug: "what-is-liver-qi-stagnation",
    title: "What Is Liver Qi Stagnation?",
        text: "A plain-English guide to liver qi stagnation in traditional food writing: movement described as stuck, and the light, aromatic ingredients that get it moving.",
  },
  {
    slug: "what-is-kidney-essence",
    title: "What Is Kidney Essence (Jing)?",
        text: "A plain-English guide to kidney essence (jing) in traditional food writing: the body's deepest reserves and the dark, richly flavored foods said to nourish them.",
  },
  {
    slug: "what-is-lung-qi",
    title: "What Is Lung Qi?",
        text: "A kitchen-reader's guide to Lung Qi (Fei Qi) in traditional food writing: the Lungs as a high canopy that draws in freshness and sends a fine mist outward.",
  },
  {
    slug: "what-is-heart-fire",
    title: "What Is Heart Fire?",
        text: "A plain-English guide to Heart Fire (xin huo) in traditional food writing: an over-hot, overactive tendency answered with bitter-cool, clear, settling foods.",
  },
  {
    slug: "what-is-yang-deficiency",
    title: "What Is Yang Deficiency?",
        text: "A traditional kitchen-language guide to yang deficiency (yang xu): not enough inner warmth and drive, matched with warming dishes and slow simmers.",
  },
  {
    slug: "what-is-blood-stasis",
    title: "What Is Blood Stasis?",
        text: "A plain-English guide to blood stasis in traditional food writing: the image of holding, settling, or slowed movement in classical food and herb language.",
  },
  {
    slug: "what-is-spleen-qi-deficiency",
    title: "What Is Spleen Qi Deficiency?",
        text: "A kitchen-language guide to Spleen Qi Deficiency: when the body's cooking fire for transforming food runs low, steered toward warm, simple dishes.",
  },
  {
    slug: "what-is-heart-blood-deficiency",
    title: "What Is Heart Blood Deficiency?",
        text: "A plain-English guide to Heart Blood Deficiency in traditional food writing: a multi-part label combining Heart, Blood, and Deficiency as linked images.",
  },
  {
    slug: "what-is-qi-deficiency",
    title: "What Is Qi Deficiency?",
        text: "A plain-English guide to qi deficiency in traditional food writing: historical vocabulary for reading ingredient descriptions, not a modern self-check.",
  },
  {
    slug: "what-is-wind-cold",
    title: "What Is Wind-Cold?",
        text: "A plain-English guide to Wind-Cold in traditional food writing: a weather-image phrase combining wind and cold for reading seasonal food language.",
  },
  {
    slug: "what-is-wind-heat",
    title: "What Is Wind-Heat?",
        text: "A plain-English guide to Wind-Heat in traditional food writing: a weather-image phrase bringing together wind and heat in seasonal notes and ingredient lists.",
  },
  {
    slug: "what-is-liver-blood-deficiency",
    title: "What Is Liver Blood Deficiency?",
        text: "A plain-English guide to Liver Blood Deficiency in traditional food writing: a three-part label combining Liver, Blood, and Deficiency as historical vocabulary.",
  },

  {
    slug: "what-is-stomach-yin-deficiency",
    title: "What Is Stomach Yin Deficiency?",
        text: "A plain-English guide to Stomach Yin Deficiency in traditional food writing: a three-part label built from Stomach, Yin, and Deficiency, read as a phrase to translate rather than a modern category.",
  },
  {
    slug: "what-is-lung-yin-deficiency",
    title: "What Is Lung Yin Deficiency?",
        text: "A plain-English guide to Lung Yin Deficiency in traditional food writing: a phrase composed of Lung, Yin, and Deficiency from a historical vocabulary system.",
  },


  {
    slug: "what-is-kidney-yang-deficiency",
    title: "What Is Kidney Yang Deficiency?",
        text: "A plain-English guide to Kidney Yang Deficiency in traditional food writing: a compact phrase made of Kidney, Yang, and Deficiency from a historical system.",
  },

  {
    slug: "what-is-liver-qi-stagnation",
    title: "What Is Liver Qi Stagnation?",
    text: "A comprehensive guide to the traditional concept of Liver Qi Stagnation — what the Liver represents, how Qi stagnation causes physical tension, emotional stress, and digestive upset, signs, causes, traditional approaches, and lifestyle and kitchen notes.",
  },

  {
    slug: "what-is-heart-yin-deficiency",
    title: "What Is Heart Yin Deficiency?",
        text: "A plain-English guide to Heart Yin Deficiency in traditional food writing: a phrase combining Heart, Yin, and Deficiency read as cultural food-writing language.",
  },

  {
    slug: "what-is-lung-qi-deficiency",
    title: "What Is Lung Qi Deficiency?",
        text: "A plain-English guide to Lung Qi Deficiency in traditional food writing: a phrase combining Lung, Qi, and Deficiency as compact historical vocabulary.",
  },

  {
    slug: "what-is-kidney-yin-deficiency",
    title: "What Is Kidney Yin Deficiency?",
        text: "A plain-English guide to Kidney Yin Deficiency in traditional food writing: a phrase composed of Kidney, Yin, and Deficiency from a historical system.",
  },

  {
    "slug": "what-is-herbal-tea-a-plain-english-guide-to-infusions-and-tisanes",
    "title": "What Is Herbal Tea? A Plain-English Guide to Infusions and Tisanes",
    "text": "A plain-English guide to herbal tea: what infusions and tisanes are, how they differ from true tea, and how to approach them in the kitchen."
  },
  {
    "slug": "herbal-tea-vs-tea-what-is-the-difference",
    "title": "Herbal Tea vs. Tea: What Is the Difference?",
    "text": "A plain-English guide to herbal tea versus tea: what makes a tisane different from tea made from the Camellia sinensis plant, with clear kitchen context."
  },
  {
    "slug": "caffeine-free-herbal-tea-a-beginner-s-kitchen-guide",
    "title": "Caffeine-Free Herbal Tea: A Beginner's Kitchen Guide",
    "text": "A plain-English guide to caffeine-free herbal tea: which infusions contain no caffeine and how to choose them in a beginner's kitchen."
  },
  {
    "slug": "how-to-make-herbal-tea-a-simple-food-first-method",
    "title": "How to Make Herbal Tea: A Simple Food-First Method",
    "text": "A plain-English guide to making herbal tea: a simple food-first method for steeping herbs and botanicals at home."
  },
  {
    "slug": "how-to-steep-loose-leaf-herbal-tea-a-clear-beginner-method",
    "title": "How to Steep Loose-Leaf Herbal Tea: A Clear Beginner Method",
    "text": "A plain-English guide to steeping loose-leaf herbal tea: a clear beginner method for infusing dried leaves and flowers."
  },
  {
    "slug": "loose-leaf-tea-vs-tea-bags-a-practical-kitchen-comparison",
    "title": "Loose-Leaf Tea vs. Tea Bags: A Practical Kitchen Comparison",
    "text": "A plain-English guide to loose-leaf tea versus tea bags: how the two forms differ in flavor, steeping, and everyday kitchen use."
  },
  {
    "slug": "cold-brew-herbal-tea-a-plain-english-make-ahead-guide",
    "title": "Cold Brew Herbal Tea: A Plain-English Make-Ahead Guide",
    "text": "A plain-English guide to cold brew herbal tea: a make-ahead method for steeping herbs and botanicals slowly in cool water."
  },
  {
    "slug": "tea-infusion-vs-decoction-a-plain-english-kitchen-difference",
    "title": "Tea Infusion vs. Decoction: A Plain-English Kitchen Difference",
    "text": "A plain-English guide to tea infusion versus decoction: how steeping and simmering extract flavor differently in the kitchen."
  },
  {
    "slug": "herbal-tea-storage-how-to-keep-dried-blends-fresh",
    "title": "Herbal Tea Storage: How to Keep Dried Blends Fresh",
    "text": "A plain-English guide to herbal tea storage: how to keep dried blends fresh, dry, and aromatic in the pantry."
  },
  {
    "slug": "how-long-does-herbal-tea-last-a-simple-pantry-guide",
    "title": "How Long Does Herbal Tea Last? A Simple Pantry Guide",
    "text": "A plain-English guide to herbal tea freshness: how long dried herbal tea lasts and how to tell when it has faded."
  },
  {
    "slug": "tea-blends-for-beginners-a-practical-flavor-first-guide",
    "title": "Tea Blends for Beginners: A Practical Flavor-First Guide",
    "text": "A plain-English guide to tea blends: how to combine flavors in a balanced, flavor-first way for beginners."
  },
  {
    "slug": "floral-tea-basics-how-to-brew-a-balanced-fragrant-cup",
    "title": "Floral Tea Basics: How to Brew a Balanced, Fragrant Cup",
    "text": "A plain-English guide to floral tea: how to brew a balanced, fragrant cup from dried flowers."
  },
  {
    "slug": "roasted-tea-basics-a-guide-to-toasty-leaves-and-grains",
    "title": "Roasted Tea Basics: A Guide to Toasty Leaves and Grains",
    "text": "A plain-English guide to roasted tea: how toasty leaves and grains develop their warm, nutty flavor."
  },
  {
    "slug": "what-is-gongfu-tea-a-plain-english-tea-brewing-introduction",
    "title": "What Is Gongfu Tea? A Plain-English Tea-Brewing Introduction",
    "text": "A plain-English guide to gongfu tea: a tea-brewing introduction to the small-pot, multiple-infusion method."
  },
  {
    "slug": "chinese-tea-ceremony-basics-a-respectful-beginner-introduction",
    "title": "Chinese Tea Ceremony Basics: A Respectful Beginner Introduction",
    "text": "A plain-English guide to the Chinese tea ceremony: a respectful beginner introduction to its steps and etiquette."
  },
];

export const basicsCards = rawBasicsCards.map((card) => sanitizeContentCard(card));

export const classicsCards = [
  {
    slug: "huangdi-neijing",
    title: "Huangdi Neijing",
    text: "Why this foundational classic still shapes traditional herb language today.",
  },
  {
    slug: "bencao-gangmu",
    title: "Bencao Gangmu",
    text: "A beginner's entry point into China's great herbal encyclopedia.",
  },
  {
    slug: "shanghan-lun",
    title: "Shanghan Lun",
    text: "How classical formula thinking continues to influence traditional practice.",
  },
  {
    slug: "shen-nong-ben-cao-jing",
    title: "Shen Nong Ben Cao Jing",
    text: "An early classical herb text that helps readers understand where herb categories began.",
  },
  {
    slug: "jin-gui-yao-lue",
    title: "Jin Gui Yao Lue",
    text: "A key classic for formula thinking, practical patterns, and educational depth.",
  },
  {
    slug: "wen-bing-xue",
    title: "Wen Bing Xue",
    text: "A simple introduction to the warm-season tradition behind later heat-language.",
  },
];

const rawRecipeCards = [
  {
    slug: "a-simple-warming-soup-guide-for-cold-weather",
    title: "A Simple Warming Soup Guide for Cold Weather",
    text: "A gentle introduction to seasonal kitchen traditions built around warming ingredients.",
  },
  {
    slug: "jujube-and-ginger-tea-for-busy-weeks",
    title: "Jujube and Ginger Tea for Busy Weeks",
    text: "A short, practical jujube tea article built around Chinese red dates and fresh ginger.",
  },
  {
    slug: "pear-and-lily-bulb-soup-for-dry-days",
    title: "Pear and Lily Bulb Soup for Dry Days",
    text: "A gentle seasonal kitchen article built around an easy dryness-related pairing.",
  },
  {
    slug: "black-sesame-breakfast-ideas-for-beginners",
    title: "Black Sesame Breakfast Ideas for Beginners",
    text: "A pantry-friendly article that turns black sesame into an everyday-use kitchen guide.",
  },
  {
    slug: "chrysanthemum-and-mint-cooling-tea-basics",
    title: "Chrysanthemum and Mint Tea",
    text: "A bright, cooling two-ingredient tea pairing chrysanthemum flower with peppermint to soothe tired eyes and clear the head on hot days.",
  },
  {
    slug: "chrysanthemum-tea-basics",
    title: "Chrysanthemum Tea Basics",
    text: "A simple floral tea page that gives readers a direct chrysanthemum tea entry point with clear steeping steps.",
  },
  {
    slug: "goji-berry-porridge-for-gentle-mornings",
    title: "Goji Berry Porridge for Gentle Mornings",
    text: "A soft breakfast-style page built around one of the easiest pantry herbs for beginners.",
  },
  {
    slug: "5-easy-traditional-kitchen-ingredients-for-beginners",
    title: "5 Easy Traditional Kitchen Ingredients for Beginners",
    text: "Five easy-to-find pantry ingredients — ginger, jujube, goji, chrysanthemum, and black sesame — with a simple brewed cup method.",
  },
  {
    slug: "lotus-seed-and-longan-sweet-soup-basics",
    title: "Lotus Seed and Longan Sweet Soup Basics",
    text: "A gentle sweet-soup article that connects lotus seed and dried longan through one classic pantry bowl.",
  },
  {
    slug: "chen-pi-tea-for-heavy-meal-days",
    title: "Chen Pi Tea for Heavy Meal Days",
    text: "A pantry-style aged tangerine peel tea with steeping and simmering options, optional ginger or hawthorn, and storage notes.",
  },
  {
    slug: "hawthorn-berry-tea-for-rich-meals",
    title: "Hawthorn Berry Tea for Rich Meals",
    text: "A tart dried hawthorn berry tea for after richer meals, with optional chen pi or ginger, iced prep, and safety notes.",
  },
  {
    slug: "black-sesame-and-jujube-breakfast-bowl",
    title: "Black Sesame and Jujube Breakfast Bowl",
    text: "A toasted black sesame and jujube breakfast bowl over oats or congee, with texture, sweetness, and allergy notes.",
  },
  {
    slug: "jobs-tears-porridge-for-heavy-days",
    title: "Job's Tears Porridge for Heavy Days",
    text: "A stovetop or pressure-cooker job's tears porridge with soak and water-ratio tips plus sweet and savory finishes.",
  },
  {
    slug: "pear-and-chrysanthemum-tea-for-warm-afternoons",
    title: "Pear and Chrysanthemum Tea for Warm Afternoons",
    text: "A light pear and chrysanthemum tea with a stovetop method and cold-brew option, plus serving and storage notes.",
  },
  {
    slug: "mulberry-and-goji-tea-basics",
    title: "Mulberry and Goji Tea Basics",
    text: "A pantry mulberry and goji tea with a gentle steep or stronger simmer, plus iced and concentrate options.",
  },
  {
    slug: "goji-and-chrysanthemum-tea-basics",
    title: "Goji and Chrysanthemum Tea for Eye Health",
    text: "A classic East Asian tea pairing — Goji Berry and Chrysanthemum for eye support, backed by zeaxanthin, lutein, and anti-inflammatory flavonoids.",
  },
  {
    slug: "jujube-and-lotus-seed-congee-for-quiet-evenings",
    title: "Jujube and Lotus Seed Congee for Quiet Evenings",
    text: "A soft pantry congee page that deepens jujube and lotus seed reading with a very approachable rice bowl.",
  },
  {
    slug: "tremella-and-pear-sweet-soup-basics",
    title: "Tremella and Pear Sweet Soup Basics",
    text: "A soft tremella and snow pear sweet soup with rehydration notes, a low simmer, and optional jujube and goji.",
  },
  {
    slug: "adzuki-bean-and-jobs-tears-soup-basics",
    title: "Red Bean and Job's Tears Soup",
    text: "A classic two-ingredient damp-clearing soup pairing adzuki bean with Job's Tears — simple, nourishing, and gentle on digestion.",
  },
  {
    slug: "chinese-yam-and-carrot-soup-basics",
    title: "Chinese Yam and Carrot Soup Basics",
    text: "A mild Chinese yam and carrot soup with a low simmer, ginger, and simple finishing and storage notes.",
  },
  {
    slug: "perilla-and-ginger-soup-for-cool-days",
    title: "Perilla and Ginger Soup for Cool Days",
    text: "A fragrant perilla leaf and ginger soup with fresh leaves added at the end and a clear, light broth.",
  },
  {
    slug: "tremella-and-lotus-seed-sweet-soup-basics",
    title: "Tremella and Lotus Seed Sweet Soup Basics",
    text: "A tremella and lotus seed sweet soup with rehydration and trimming steps, texture cues, and storage notes.",
  },
  {
    slug: "schisandra-and-jujube-tea-basics",
    title: "Schisandra and Jujube Tea Basics",
    text: "A simple schisandra and jujube tea balancing tart, resinous berries with mellow red dates, plus cold-steep and concentrate options.",
  },
  {
    slug: "monk-fruit-and-pear-tea-basics",
    title: "Monk Fruit and Pear Tea Basics",
    text: "A quietly sweet whole monk fruit and pear tea with a short simmer and pear added late for texture.",
  },
  {
    slug: "walnut-and-black-sesame-paste-basics",
    title: "Walnut and Black Sesame Paste Basics",
    text: "A toasted walnut and black sesame paste with a gentle thickening slurry for a smooth, spoonable breakfast bowl.",
  },
  {
    slug: "barley-sprout-and-chen-pi-tea-basics",
    title: "Barley Sprout and Chen Pi Tea Basics",
    text: "A toasty barley sprout and chen pi tea with bright citrus aroma and a short simmer for a low-acidity cup.",
  },
  {
    slug: "chinese-yam-and-jujube-porridge-basics",
    title: "Chinese Yam and Jujube Porridge Basics",
    text: "A gentle Chinese yam and jujube porridge with rice or oats, a silky texture, and simple serving and storage notes.",
  },
  {
    slug: "tangerine-peel-and-pear-warm-tea-basics",
    title: "Tangerine Peel and Pear Warm Tea Basics",
    text: "A light tangerine (chen pi) peel and pear warm tea with citrus perfume and a short, low simmer.",
  },
  {
    slug: "osmanthus-and-pear-tea-basics",
    title: "Osmanthus and Pear Tea",
    text: "A fragrant autumn tea pairing sweet osmanthus flower with moistening pear to gently soothe dry throats.",
  },
  {
    slug: "jasmine-and-pear-tea-basics",
    title: "Jasmine and Pear Tea Basics",
    text: "A fragrant jasmine and pear tea with a late jasmine steep to keep the floral aroma bright.",
  },
  {
    slug: "rose-bud-and-mulberry-leaf-tea-basics",
    title: "Rose Bud and Mulberry Leaf Tea Basics",
    text: "A light rose bud and mulberry leaf tea with floral perfume over a clean, green base and a gentle steep.",
  },
  {
    slug: "lotus-leaf-and-burdock-root-tea-basics",
    title: "Lotus Leaf and Burdock Root Tea Basics",
    text: "An earthy lotus leaf and burdock root tea with a steep or gentle simmer and pantry-friendly notes.",
  },
  {
    slug: "cassia-seed-and-corn-silk-tea-basics",
    title: "Cassia Seed and Corn Silk Tea",
    text: "A classic two-ingredient summer tea pairing roasted cassia seed with corn silk to gently support the eyes, liver, and kidneys.",
  },
  {
    slug: "lotus-root-soup-basics",
    title: "Lotus Root and Pork Rib Soup",
    text: "A deeply nourishing Cantonese classic pairing lotus root with pork ribs, red dates, and ginger for a warming autumn broth.",
  },
  {
    slug: "astragalus-and-jujube-chicken-broth",
    title: "Astragalus and Jujube Chicken Broth",
    text: "A comforting astragalus and jujube chicken broth with a slow simmer, clear-stock tips, and food-safety guidance.",
  },
  {
    slug: "poria-and-coix-seed-congee",
    title: "Poria and Coix Seed Congee",
    text: "A quietly mild poria and coix seed rice congee with a single-pot method, texture checkpoints, and storage notes.",
  },
  {
    slug: "ginger-and-brown-sugar-tea-for-cold-days",
    title: "Ginger and Brown Sugar Tea for Cold Days",
    text: "A classic traditional remedy for dispelling cold — fresh ginger paired with unrefined brown sugar for winter chills.",
  },
  {
    slug: "mung-bean-soup-for-summer-heat",
    title: "Mung Bean Soup for Summer Heat",
    text: "The quintessential summer beverage in East Asian traditions — a cooling mung bean soup for hot weather.",
  },
  {
    slug: "black-sesame-walnut-porridge-for-healthy-aging",
    title: "Black Sesame and Walnut Porridge for Healthy Aging",
    text: "A classic traditional recipe — black sesame seed and walnut combined in a warming porridge for sustained energy and healthy aging support.",
  },
  {
    slug: "chestnut-chicken-soup-for-stamina",
    title: "Chestnut and Chicken Soup for Stamina",
    text: "A classic autumn and winter comfort soup — chestnut and chicken paired for building energy and warming the body, with clear steps and traditional kitchen context.",
  },
  {
    slug: "white-wood-ear-and-pear-soup-for-autumn-dryness",
    title: "White Wood Ear and Pear Soup for Autumn Dryness",
    text: "A gentle, deeply hydrating dessert soup for autumn — White Wood Ear mushroom and Asian Pear combine to nourish Yin and moisten the Lungs.",
  },
  {
    slug: "four-gentlemen-soup-si-jun-zi-tang",
    title: "Four Gentlemen Soup (Si Jun Zi Tang)",
    text: "The most famous and foundational recipe in traditional Chinese wellness — a harmonious blend of four gentle herbs for tonifying Qi and supporting the digestive system.",
  },
  {
    slug: "longan-and-red-date-tea-for-restful-sleep",
    title: "Longan and Red Date Tea for Restful Sleep",
    text: "A beloved, naturally sweet infusion used throughout East Asia — Longan and Red Date pair as the ultimate remedy for Heart Blood Deficiency, calming a restless mind and encouraging deep sleep.",
  },
  {
    slug: "ginger-brown-sugar-tea-for-cold-relief",
    title: "Ginger and Brown Sugar Tea for Cold Relief",
    text: "The immediate traditional response for cold and chills — fresh ginger and brown sugar promote a light sweat to push out Wind-Cold before it settles deeper into the body.",
  },
  {
    "slug": "chamomile-tea-a-simple-floral-cup-for-your-evening-kitchen",
    "title": "Chamomile Tea: A Simple Floral Cup for Your Evening Kitchen",
    "text": "A simple chamomile tea recipe with dried chamomile flowers and orange peel: a gentle, floral evening cup with clear steeping steps, serving notes, and safety context."
  },
  {
    "slug": "iced-chamomile-tea-a-light-floral-drink-for-warm-afternoons",
    "title": "Iced Chamomile Tea: A Light Floral Drink for Warm Afternoons",
    "text": "A light iced chamomile tea recipe with chamomile flowers and lemon slices: a cooling, floral drink for warm afternoons with clear steps and serving notes."
  },
  {
    "slug": "peppermint-tea-a-bright-simple-pantry-infusion",
    "title": "Peppermint Tea: A Bright, Simple Pantry Infusion",
    "text": "A bright peppermint tea recipe with peppermint leaves and lemon peel: a simple pantry infusion with clear steeping steps, serving notes, and safety context."
  },
  {
    "slug": "iced-mint-tea-a-crisp-make-ahead-pitcher-recipe",
    "title": "Iced Mint Tea: A Crisp Make-Ahead Pitcher Recipe",
    "text": "A crisp iced mint tea recipe with fresh mint leaves and cucumber slices: a make-ahead pitcher drink with clear steps and serving notes."
  },
  {
    "slug": "hibiscus-tea-a-tart-ruby-pantry-infusion",
    "title": "Hibiscus Tea: A Tart Ruby Pantry Infusion",
    "text": "A tart hibiscus tea recipe with dried hibiscus flowers and orange peel: a ruby pantry infusion with clear steeping steps, serving notes, and safety context."
  },
  {
    "slug": "iced-hibiscus-tea-a-tangy-make-ahead-summer-drink",
    "title": "Iced Hibiscus Tea: A Tangy Make-Ahead Summer Drink",
    "text": "A tangy iced hibiscus tea recipe with dried hibiscus flowers and fresh lime: a make-ahead summer drink with clear steps and serving notes."
  },
  {
    "slug": "hibiscus-agua-fresca-a-tart-floral-kitchen-drink",
    "title": "Hibiscus Agua Fresca: A Tart Floral Kitchen Drink",
    "text": "A tart hibiscus agua fresca recipe with dried hibiscus flowers and cinnamon: a floral kitchen drink with clear steps and serving notes."
  },
  {
    "slug": "lemongrass-tea-a-citrusy-stovetop-infusion",
    "title": "Lemongrass Tea: A Citrusy Stovetop Infusion",
    "text": "A citrusy lemongrass tea recipe with fresh lemongrass and lime peel: a stovetop infusion with clear steps and serving notes."
  },
  {
    "slug": "lemongrass-ginger-tea-a-bright-warming-pantry-cup",
    "title": "Lemongrass Ginger Tea: A Bright Warming Pantry Cup",
    "text": "A bright lemongrass ginger tea recipe with fresh lemongrass and ginger: a warming pantry cup with clear steps and serving notes."
  },
  {
    "slug": "lemon-balm-tea-a-soft-citrus-herb-infusion",
    "title": "Lemon Balm Tea: A Soft Citrus-Herb Infusion",
    "text": "A soft lemon balm tea recipe with dried lemon balm and apple slices: a citrus-herb infusion with clear steps and serving notes."
  },
  {
    "slug": "lavender-tea-a-light-floral-cup-for-a-quiet-kitchen-routine",
    "title": "Lavender Tea: A Light Floral Cup for a Quiet Kitchen Routine",
    "text": "A light lavender tea recipe with culinary lavender and honey: a floral cup for a quiet kitchen routine with clear steps and serving notes."
  },
  {
    "slug": "fennel-tea-a-warm-seed-infusion-with-sweet-anise-notes",
    "title": "Fennel Tea: A Warm Seed Infusion with Sweet Anise Notes",
    "text": "A warm fennel tea recipe with fennel seeds and orange peel: a sweet anise seed infusion with clear steps and serving notes."
  },
  {
    "slug": "coriander-seed-tea-a-toasted-seed-infusion-for-the-pantry",
    "title": "Coriander Seed Tea: A Toasted Seed Infusion for the Pantry",
    "text": "A toasted coriander seed tea recipe with coriander seeds and fresh ginger: a pantry infusion with clear steps and serving notes."
  },
  {
    "slug": "cardamom-tea-a-fragrant-stovetop-cup-with-warm-spice",
    "title": "Cardamom Tea: A Fragrant Stovetop Cup with Warm Spice",
    "text": "A fragrant cardamom tea recipe with green cardamom pods and black tea: a warm stovetop cup with clear steps and serving notes."
  },
  {
    "slug": "star-anise-tea-a-simple-whole-spice-infusion",
    "title": "Star Anise Tea: A Simple Whole-Spice Infusion",
    "text": "A simple star anise tea recipe with star anise and tangerine peel: a whole-spice infusion with clear steps and serving notes."
  },
  {
    "slug": "clove-tea-a-short-steep-whole-spice-kitchen-recipe",
    "title": "Clove Tea: A Short-Steep Whole-Spice Kitchen Recipe",
    "text": "A short-steep clove tea recipe with whole cloves and apple slices: a warm whole-spice kitchen recipe with clear steps and serving notes."
  },
  {
    "slug": "cinnamon-apple-tea-a-cozy-stovetop-fruit-infusion",
    "title": "Cinnamon Apple Tea: A Cozy Stovetop Fruit Infusion",
    "text": "A cozy cinnamon apple tea recipe with cinnamon stick and apple slices: a stovetop fruit infusion with clear steps and serving notes."
  },
  {
    "slug": "turmeric-tea-a-golden-pantry-drink-with-gentle-spice",
    "title": "Turmeric Tea: A Golden Pantry Drink with Gentle Spice",
    "text": "A golden turmeric tea recipe with ground turmeric and fresh ginger: a pantry drink with gentle spice and clear steps and serving notes."
  },
  {
    "slug": "golden-milk-a-simple-turmeric-spice-drink-for-beginners",
    "title": "Golden Milk: A Simple Turmeric Spice Drink for Beginners",
    "text": "A simple golden milk recipe with ground turmeric and oat milk: a warming turmeric spice drink for beginners with clear steps and serving notes."
  },
  {
    "slug": "ginger-turmeric-tea-a-bright-stovetop-spice-infusion",
    "title": "Ginger Turmeric Tea: A Bright Stovetop Spice Infusion",
    "text": "A bright ginger turmeric tea recipe with fresh ginger and ground turmeric: a stovetop spice infusion with clear steps and serving notes."
  },
  {
    "slug": "roasted-barley-tea-a-toasty-pantry-drink-for-beginners",
    "title": "Roasted Barley Tea: A Toasty Pantry Drink for Beginners",
    "text": "A toasty roasted barley tea recipe with roasted barley and water: a caffeine-free pantry drink for beginners with clear steps and serving notes."
  },
  {
    "slug": "roasted-corn-tea-a-nutty-stovetop-grain-infusion",
    "title": "Roasted Corn Tea: A Nutty Stovetop Grain Infusion",
    "text": "A nutty roasted corn tea recipe with roasted corn kernels and water: a stovetop grain infusion with clear steps and serving notes."
  },
  {
    "slug": "genmaicha-tea-how-to-brew-japanese-green-tea-with-roasted-rice",
    "title": "Genmaicha Tea: How to Brew Japanese Green Tea with Roasted Rice",
    "text": "A genmaicha tea brewing guide for Japanese green tea with roasted rice: clear steps, serving notes, and pantry context."
  },
  {
    "slug": "hojicha-tea-a-roasted-green-tea-brewing-guide",
    "title": "Hojicha Tea: A Roasted Green Tea Brewing Guide",
    "text": "A hojicha tea brewing guide for roasted green tea: clear steps, serving notes, and pantry context."
  },
  {
    "slug": "hojicha-latte-a-toasty-tea-drink-for-your-home-kitchen",
    "title": "Hojicha Latte: A Toasty Tea Drink for Your Home Kitchen",
    "text": "A toasty hojicha latte recipe with hojicha tea leaves and milk or oat milk: a home kitchen tea drink with clear steps and serving notes."
  },
  {
    "slug": "jasmine-green-tea-a-simple-brewing-guide-for-floral-tea",
    "title": "Jasmine Green Tea: A Simple Brewing Guide for Floral Tea",
    "text": "A jasmine green tea brewing guide for floral tea: clear steps, serving notes, and pantry context."
  },
  {
    "slug": "osmanthus-tea-a-floral-kitchen-cup-with-honeyed-aroma",
    "title": "Osmanthus Tea: A Floral Kitchen Cup with Honeyed Aroma",
    "text": "A floral osmanthus tea recipe with dried osmanthus flowers and black tea: a honeyed kitchen cup with clear steps and serving notes."
  },
  {
    "slug": "rose-tea-a-floral-pantry-infusion-with-simple-steeping-steps",
    "title": "Rose Tea: A Floral Pantry Infusion with Simple Steeping Steps",
    "text": "A floral rose tea recipe with dried rose buds and lemon peel: a pantry infusion with simple steeping steps and serving notes."
  },
  {
    "slug": "butterfly-pea-tea-a-blue-floral-drink-with-citrus-color-change",
    "title": "Butterfly Pea Tea: A Blue Floral Drink with Citrus Color Change",
    "text": "A blue butterfly pea tea recipe with butterfly pea flowers and fresh lemon: a floral drink with a citrus color change and clear steps."
  },
  {
    "slug": "rooibos-tea-a-naturally-caffeine-free-pantry-cup",
    "title": "Rooibos Tea: A Naturally Caffeine-Free Pantry Cup",
    "text": "A naturally caffeine-free rooibos tea recipe with rooibos tea and orange peel: a pantry cup with clear steps and serving notes."
  },
  {
    "slug": "honeybush-tea-a-honey-scented-herbal-cup-for-beginners",
    "title": "Honeybush Tea: A Honey-Scented Herbal Cup for Beginners",
    "text": "A honeybush tea recipe with honeybush tea and vanilla bean: a honey-scented, naturally caffeine-free herbal cup for beginners with clear steps and serving notes."
  },
  {
    "slug": "masala-chai-a-home-kitchen-guide-to-spiced-milk-tea",
    "title": "Masala Chai: A Home Kitchen Guide to Spiced Milk Tea",
    "text": "A masala chai recipe with black tea and cardamom and cinnamon: a spiced milk tea home-kitchen guide with clear steps and serving notes."
  },
  {
    "slug": "chinese-tea-eggs-a-simple-five-spice-pantry-recipe",
    "title": "Chinese Tea Eggs: A Simple Five-Spice Pantry Recipe",
    "text": "A Chinese tea eggs recipe with black tea and star anise and soy sauce: a simple five-spice pantry recipe with clear steps and serving notes."
  },
  {
    "slug": "tea-smoked-mushrooms-a-savory-kitchen-project-with-black-tea",
    "title": "Tea-Smoked Mushrooms: A Savory Kitchen Project with Black Tea",
    "text": "A tea-smoked mushrooms recipe with black tea leaves and shiitake mushrooms: a savory kitchen project with clear steps and serving notes."
  },
  {
    "slug": "shiitake-mushroom-soup-a-simple-savory-broth-for-weeknights",
    "title": "Shiitake Mushroom Soup: A Simple Savory Broth for Weeknights",
    "text": "A shiitake mushroom soup recipe with dried shiitake mushrooms and tofu: a simple savory broth for weeknights with clear steps and serving notes."
  },
  {
    "slug": "tofu-and-mushroom-soup-a-light-pantry-bowl-with-ginger",
    "title": "Tofu and Mushroom Soup: A Light Pantry Bowl with Ginger",
    "text": "A tofu and mushroom soup recipe with firm tofu and shiitake mushrooms: a light pantry bowl with ginger, with clear steps and serving notes."
  },
  {
    "slug": "winter-melon-soup-a-light-chinese-kitchen-recipe",
    "title": "Winter Melon Soup: A Light Chinese Kitchen Recipe",
    "text": "A winter melon soup recipe with winter melon and ginger slices: a light Chinese kitchen recipe with clear steps and serving notes."
  },
  {
    "slug": "daikon-radish-soup-a-clear-broth-with-ginger-and-scallions",
    "title": "Daikon Radish Soup: A Clear Broth with Ginger and Scallions",
    "text": "A daikon radish soup recipe with daikon radish and fresh ginger: a clear broth with scallions, with clear steps and serving notes."
  },
  {
    "slug": "napa-cabbage-soup-a-light-pantry-broth-with-tofu",
    "title": "Napa Cabbage Soup: A Light Pantry Broth with Tofu",
    "text": "A napa cabbage soup recipe with napa cabbage and firm tofu: a light pantry broth with clear steps and serving notes."
  },
  {
    "slug": "five-spice-vegetable-broth-a-fragrant-base-for-noodles-and-rice",
    "title": "Five-Spice Vegetable Broth: A Fragrant Base for Noodles and Rice",
    "text": "A five-spice vegetable broth recipe with Chinese five-spice and carrot and mushroom: a fragrant base for noodles and rice with clear steps and serving notes."
  },
  {
    "slug": "rice-cooker-congee-an-easy-everyday-porridge-method",
    "title": "Rice Cooker Congee: An Easy Everyday Porridge Method",
    "text": "A rice cooker congee recipe with white rice and fresh ginger: an easy everyday porridge method with clear steps and serving notes."
  },
  {
    "slug": "instant-pot-congee-a-straightforward-weeknight-porridge",
    "title": "Instant Pot Congee: A Straightforward Weeknight Porridge",
    "text": "An Instant Pot congee recipe with white rice and scallions: a straightforward weeknight porridge with clear steps and serving notes."
  },
  {
    "slug": "chicken-congee-a-savory-rice-porridge-for-the-home-kitchen",
    "title": "Chicken Congee: A Savory Rice Porridge for the Home Kitchen",
    "text": "A chicken congee recipe with chicken thighs and fresh ginger: a savory rice porridge for the home kitchen with clear steps and serving notes."
  },
  {
    "slug": "savory-tofu-congee-a-gentle-plant-based-rice-bowl",
    "title": "Savory Tofu Congee: A Gentle Plant-Based Rice Bowl",
    "text": "A savory tofu congee recipe with firm tofu and white rice: a gentle plant-based rice bowl with clear steps and serving notes."
  },
  {
    "slug": "millet-porridge-a-simple-golden-grain-breakfast-bowl",
    "title": "Millet Porridge: A Simple Golden Grain Breakfast Bowl",
    "text": "A millet porridge recipe with millet and jujube: a simple golden grain breakfast bowl with clear steps and serving notes."
  },
  {
    "slug": "pumpkin-congee-a-creamy-rice-porridge-with-pantry-comfort",
    "title": "Pumpkin Congee: A Creamy Rice Porridge with Pantry Comfort",
    "text": "A pumpkin congee recipe with pumpkin and white rice: a creamy rice porridge with pantry comfort, with clear steps and serving notes."
  },
  {
    "slug": "black-rice-porridge-a-nutty-breakfast-bowl-with-jujube",
    "title": "Black Rice Porridge: A Nutty Breakfast Bowl with Jujube",
    "text": "A black rice porridge recipe with black rice and jujube: a nutty whole-grain breakfast bowl with clear steps and serving notes."
  },
  {
    "slug": "barley-congee-a-soft-grain-bowl-for-a-simple-pantry-breakfast",
    "title": "Barley Congee: A Soft Grain Bowl for a Simple Pantry Breakfast",
    "text": "A barley congee recipe with pearled barley and carrot: a soft grain bowl for a simple pantry breakfast with clear steps and serving notes."
  },
  {
    "slug": "sweet-rice-porridge-a-soft-breakfast-bowl-with-asian-pear",
    "title": "Sweet Rice Porridge: A Soft Breakfast Bowl with Asian Pear",
    "text": "A sweet rice porridge recipe with sweet rice and Asian pear: a soft breakfast bowl with clear steps and serving notes."
  },
  {
    "slug": "asian-pear-crisp-a-simple-baked-dessert-with-warm-spice",
    "title": "Asian Pear Crisp: A Simple Baked Dessert with Warm Spice",
    "text": "An Asian pear crisp recipe with Asian pear and oats and cinnamon: a simple baked dessert with warm spice and clear steps."
  },
  {
    "slug": "asian-pear-salad-a-crisp-fresh-kitchen-side-with-sesame",
    "title": "Asian Pear Salad: A Crisp, Fresh Kitchen Side with Sesame",
    "text": "An Asian pear salad recipe with Asian pear and toasted sesame: a crisp, fresh kitchen side with clear steps and serving notes."
  },
  {
    "slug": "steamed-asian-pear-dessert-a-soft-fruit-bowl-with-dates",
    "title": "Steamed Asian Pear Dessert: A Soft Fruit Bowl with Dates",
    "text": "A steamed Asian pear dessert recipe with Asian pear and jujube: a soft fruit bowl with dates and clear steps and serving notes."
  },
  {
    "slug": "black-sesame-cookies-a-toasty-pantry-baking-project",
    "title": "Black Sesame Cookies: A Toasty Pantry Baking Project",
    "text": "A black sesame cookies recipe with black sesame seeds and all-purpose flour: a toasty pantry baking project with clear steps and serving notes."
  },
  {
    "slug": "red-bean-mochi-a-beginner-friendly-sweet-rice-treat",
    "title": "Red Bean Mochi: A Beginner-Friendly Sweet Rice Treat",
    "text": "A red bean mochi recipe with sweet rice flour and adzuki bean paste: a beginner-friendly sweet rice treat with clear steps and serving notes."
  },
  {
    "slug": "tang-yuan-sweet-rice-balls-with-black-sesame-filling",
    "title": "Tang Yuan: Sweet Rice Balls with Black Sesame Filling",
    "text": "A tang yuan recipe with glutinous rice flour and black sesame filling: sweet rice balls with clear steps and serving notes."
  },
];

export const recipeCards = rawRecipeCards.map((card) => sanitizeContentCard(card));

