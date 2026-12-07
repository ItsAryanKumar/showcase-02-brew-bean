export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  body: string;
}

export const posts: BlogPost[] = [
  {
    slug: "v60-pour-over-guide",
    title: "Brewing a better V60 at home — the method we teach every Saturday",
    excerpt: "Ratio, grind, water temperature and the pour itself — the four variables that decide whether your V60 sings or sulks.",
    category: "Brewing",
    date: "2026-11-05",
    author: "Sara Fernandes",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
    body: "<p>The V60 looks simple — a cone, a filter, hot water — and that is exactly why it is unforgiving. There is nowhere to hide. Here is the method we teach in our Saturday workshops, and the one we use at the bar every day.</p>\n<h2>The ratio</h2>\n<p>Start with 1:15 — one gram of coffee to fifteen grams of water. For a single cup, that is 20 g of coffee to 300 g of water. Weigh both. Eyeballing is the single biggest reason home pour-overs disappoint.</p>\n<h2>The grind</h2>\n<p>Think coarse sand, not table salt. Too fine and the water stalls, over-extracting bitterness; too coarse and it rushes through, leaving a thin, sour cup. If your brew finishes in under two minutes, go finer; over four, go coarser.</p>\n<h2>The pour</h2>\n<p>Bloom with 50 g of water and wait 45 seconds — the coffee will swell and release gas. Then pour in slow spirals, keeping the water level steady, until you reach 300 g. Total brew time should land between 2:30 and 3:30.</p>\n<h2>The water</h2>\n<p>Use water just off the boil, around 94°C, and if your tap water is very hard, use filtered water. It makes a bigger difference than the beans you buy.</p>\n<p>Come to a Saturday workshop and we will dial in your recipe with you — bring your own dripper and we will send you home with a bag of the origin we brewed.</p>",
  },
  {
    slug: "from-chikmagalur-to-your-cup",
    title: "From Chikmagalur to your cup: how we buy our beans",
    excerpt: "We visit the same three estates every harvest, pay above fair-trade rates, and put the farmer's name on the bag. Here is why that matters.",
    category: "Stories",
    date: "2026-09-14",
    author: "Kabir Shah",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Most cafes buy coffee through importers and never meet the farmer. We do it differently, and it starts with a six-hour drive from Bengaluru every November.</p>\n<h2>The estates we buy from</h2>\n<p>Three farms: the Kelagur estate in Chikmagalur, the Suntikoppa estate in Coorg, and a small peaberry plot near Sakleshpur. Together they supply everything on our bar. We cup every lot before we commit, and we pay a fixed premium above the commodity price, agreed before the harvest.</p>\n<h2>Why the farm's name is on the bag</h2>\n<p>Traceability is not marketing for us — it is the point. When you know the farm, the altitude and the process, you know why the coffee tastes the way it does. The Kelagur lot is washed and bright; the Coorg peaberry is honey-processed and sweet.</p>\n<h2>Roasted here, within 72 hours</h2>\n<p>Beans lose their best aromatics within weeks of roasting, so we roast in small batches every morning. The bag you buy on Saturday was roasted on Friday, and the label tells you the roast date. If a bag is ever more than two weeks old, we take it off the shelf and brew it for staff.</p>\n<p>Next time you are in, ask the barista which estate is on the bar — they will tell you the story behind it.</p>",
  },
  {
    slug: "cold-brew-at-home",
    title: "Cold brew at home: 18 hours, zero skill required",
    excerpt: "No machine, no technique — just coarse coffee, cold water and patience. The easiest great coffee you will ever make.",
    category: "Brewing",
    date: "2026-07-30",
    author: "Dev Patel",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Cold brew is the most forgiving coffee there is. There is no pouring technique, no water temperature to manage, and no expensive equipment. If you can wait 18 hours, you can make cafe-quality cold brew.</p>\n<h2>What you need</h2>\n<p>Coarse-ground coffee, cold filtered water, a large jar and a fine strainer or cheesecloth. That is everything. A 1:8 ratio works well — 100 g of coffee to 800 ml of water.</p>\n<h2>The method</h2>\n<p>Combine coffee and water in the jar, stir gently, cover, and leave it on the counter for 16 to 18 hours. Not in the fridge — room temperature extracts more evenly. Then strain twice: once through a sieve, once through cloth or a paper filter.</p>\n<h2>How to serve it</h2>\n<p>The result is a concentrate. Dilute it 1:1 with cold water or milk, pour over plenty of ice, and add nothing else the first time — good cold brew is naturally sweet. It keeps in the fridge for up to a week, which means one Sunday batch covers your whole week.</p>\n<h2>Which beans to use</h2>\n<p>A naturally sweet, low-acid bean works best. Our Coorg peaberry is the one we brew in the cafe, and a 250 g bag makes about two litres of concentrate. Ask at the counter and we will grind it coarse for you.</p>",
  },
  {
    slug: "espresso-at-home-five-mistakes",
    title: "Espresso at home: the five mistakes that ruin your shot",
    excerpt: "Sour, bitter, thin, or just wrong — almost every bad home espresso comes down to one of these five fixable mistakes.",
    category: "Brewing",
    date: "2026-06-12",
    author: "Dev Patel",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1600&q=80",
    body: "<p>You bought the machine, you bought the beans, and the espresso still tastes worse than ours. It is almost never the machine. Here are the five mistakes we see most, and how to fix each one in a day.</p>\n<h2>1. Stale beans</h2>\n<p>Coffee is at its best 7–21 days after roasting. Supermarket beans roasted months ago will never make a good shot, however good your machine is. Buy small bags, check the roast date, and use them within three weeks.</p>\n<h2>2. The wrong grind</h2>\n<p>Espresso needs a fine, consistent grind. If your shot runs in 10 seconds, go finer; if it chokes and drips, go coarser. A 25–30 second extraction for a double shot is the target — and a cheap grinder with fresh beans beats an expensive machine with a bad grind.</p>\n<h2>3. No scale</h2>\n<p>Weigh your dose: 18 g in, 36 g out, in 25–30 seconds. Eyeballing the dose is the single biggest reason home shots are inconsistent. A ₹500 scale changes everything.</p>\n<h2>4. Dirty equipment</h2>\n<p>Old coffee oils go rancid and taste bitter. Backflush weekly, wipe the group head after every shot, and descale monthly. If your espresso tastes bitter no matter what you change, clean the machine first.</p>\n<h2>5. Bad water</h2>\n<p>Very hard tap water makes flat, chalky espresso. Filtered water — not distilled — is the cheapest upgrade you can make. Bring a bottle of your tap water to the cafe and we will test it with you.</p>",
  },
];
