/* Fortune Cafe — menu data (from the in-store trifold menu, v7)
   p = price, m = photo, sig = signature dish. tags: V = vegetarian AND egg-free (no meat, fish or egg). GF = gluten free.
   Never tag V on anything containing egg (eggs, omelette, pancakes, French toast, hollandaise, aioli),
   or that may contain egg (ice cream, scones) unless the owner confirms it is egg-free.  */
export const MENU = [
  {
    id: "hot", nav: "Hot Drinks", title: "Hot Drinks", kicker: "The Fortune Blend",
    blurb: "A versatile, fruity, complex three-origin blend. Black, it's a fruit-bomb; with milk it turns to sweet caramel and malt.",
    items: [
      { n: "Piccolo, Macchiato, Espresso", p: 4, m: "espresso", tags: ["V"] },
      { n: "Long Black", p: 4.8, m: "longblack", tags: ["V"] },
      { n: "Cappuccino, Flat White, Latte", p: 5.25, m: "flatwhite", tags: ["V"], sig: true },
      { n: "Vienna — Black or White", p: 6, m: "vienna", tags: ["V"] },
      { n: "Affogato", p: 6, d: "Double shot of espresso on a scoop of ice cream.", m: "affogato" },
      { n: "Chocolate", p: 5, from: true, d: "Hot Chocolate · White Hot Chocolate · Mocha · White Mocha. Superfine premium cocoa.", m: "choc", tags: ["V"] },
      { n: "Latte", p: 5, from: true, d: "Chai Latte · Matcha Latte · Turmeric Latte.", m: "matcha", tags: ["V"] },
      { n: "Tea", p: 4, from: true, d: "English Breakfast · Green · Earl Grey · Peppermint.", m: "teacup", tags: ["V"] },
      { n: "Pot of Tea", p: 5.5, m: "teapot", tags: ["V"] },
    ],
    note: "Extras +0.90 — decaf, upsize, syrups, extra shot, soy, almond, lactose-free or oat milk.",
  },
  {
    id: "cold", nav: "Cold Drinks", title: "Cold Drinks", kicker: "Iced & shaken",
    blurb: "Fresh espresso over ice, thick shakes and the Fortune Special — finished with ice cream and cream.",
    items: [
      { n: "Milkshake", p: 8, priceText: "Reg 8 · Lge 9", d: "Chocolate, Vanilla, Caramel, Banana, Strawberry.", m: "shake" },
      { n: "Thickshake", p: 8.9, d: "Chocolate, Vanilla, Caramel, Banana, Strawberry.", m: "thickshake" },
      { n: "Iced Latte", p: 7.9, d: "Fresh espresso shot over cold milk and ice.", m: "icedlatte", tags: ["V"] },
      { n: "Iced Chai", p: 7.9, d: "Chai, cold milk and ice.", m: "icedchai", tags: ["V"] },
      { n: "Iced Long Black", p: 7, d: "Fresh espresso shot, water and ice.", m: "icedlb", tags: ["V"] },
      { n: "Iced Coffee", p: 8.9, d: "Fortune Special — served with ice cream and cream.", m: "icedcoffee", sig: true },
      { n: "Iced Chocolate", p: 8.9, d: "Fortune Special — served with ice cream and cream.", m: "icedchoc" },
      { n: "Iced Mocha", p: 8.9, d: "Fortune Special — served with ice cream and cream.", m: "icedmocha" },
      { n: "Frappé", p: 8.9, d: "Coffee, Chocolate, Mocha, Chai.", m: "frappe", tags: ["V"] },
      { n: "Smoothie", p: 9, d: "Mixed Berries, Mango, Banana.", m: "smoothie", tags: ["V"] },
    ],
    note: "Free flavouring in iced drinks — Caramel, Vanilla, Hazelnut.",
  },
  {
    id: "breakfast", nav: "Breakfast", title: "Breakfast Classics", kicker: "Served all day",
    blurb: "Eggs your way, golden hash browns, hollandaise poured warm — breakfast doesn't clock off here.",
    items: [
      { n: "Bacon Eggs Benedict", p: 20.5, d: "Baby spinach, crispy bacon, hollandaise and poached eggs on an English muffin.", m: "benedict", sig: true },
      { n: "Smoked Salmon Eggs Benedict", p: 22.5, d: "Baby spinach, smoked salmon, hollandaise and poached eggs on an English muffin.", m: "benedictSalmon" },
      { n: "Big Breakky", p: 25.9, d: "Bacon, two sunny-side eggs, chipolata, roasted tomato, sautéed mushroom, hash brown and sourdough.", m: "bigbreakky", sig: true },
      { n: "Classic Breakfast", p: 18.5, d: "Bacon, two fried eggs, grilled tomato and hash brown on sourdough.", m: "classic" },
      { n: "Veggie Breakky", p: 23.5, d: "Sautéed halloumi, mushroom, avocado, roasted tomato, poached eggs, hash brown and sourdough.", m: "veggie" },
      { n: "Smashed Avocado", p: 21.9, d: "Maple-glazed bacon, poached egg, beetroot hummus, dukkah and balsamic on sourdough.", m: "smashavo" },
      { n: "Avocado on Sourdough", p: 14.5, d: "Crumbled feta, fresh tomato and basil pesto.", m: "avotoast", tags: ["V"] },
      { n: "Egg Any Style", p: 11.9, d: "Choice of bread with two eggs fried, poached or scrambled.", m: "eggs" },
      { n: "Mediterranean Omelette", p: 20.5, d: "Spinach, mushroom, sun-dried tomato and tasty cheese with sourdough. Add bacon or chicken +5.", m: "omelette" },
      { n: "Zucchini & Corn Fritter", p: 18.9, d: "With bacon, salad and tomato relish.", m: "fritter", tags: ["GF"] },
    ],
  },
  {
    id: "pancakes", nav: "Pancakes", title: "Pancakes & French Toast", kicker: "Stacked & sweet",
    blurb: "Fluffy buttermilk pancakes, maple syrup and Biscoff French toast, served all day.",
    items: [
      { n: "Classic Pancake", p: 17.5, d: "Buttermilk pancakes, banana, strawberry, maple syrup and ice cream.", m: "pancakes" },
      { n: "Canadian Breakky", p: 17.3, d: "Buttermilk pancake, bacon, sunny-side eggs and maple syrup.", m: "canadian" },
      { n: "Biscoff French Toast", p: 15.9, m: "frenchtoast" },
    ],
  },
  {
    id: "burgers", nav: "Burgers", title: "Burgers", kicker: "Off the grill",
    blurb: "House-made Angus, crunchy chicken schnitzel and the classic hamburger, every one served with chips.",
    items: [
      { n: "Gourmet Angus Beef Burger", p: 19.5, d: "House-made beef patty, beetroot, caramelised onion, lettuce and tomato with chips and BBQ sauce.", m: "burger", sig: true },
      { n: "Chicken Schnitzel Burger", p: 19.5, d: "Tomato, lettuce, cheese, chips and aioli.", m: "schnitzel" },
      { n: "Hamburger", p: 15.9, d: "Beef patty, tomato and lettuce with chips and BBQ sauce.", m: "hamburger" },
    ],
  },
  {
    id: "rolls", nav: "Rolls & Wraps", title: "Rolls, Wraps & Sandwiches", kicker: "Grab a hold",
    blurb: "Egg rolls, a breakky wrap, a proper steak sandwich and a B.L.A.T on Turkish bread.",
    items: [
      { n: "Aussie Roll", p: 17.9, d: "Bacon, two fried eggs, hash brown, avocado, cheese, relish and aioli on a bun.", m: "aussieroll" },
      { n: "Bacon and Egg Roll", p: 12.9, d: "Fried egg and bacon with BBQ sauce on Turkish bread.", m: "baconroll" },
      { n: "Breakky Wrap", p: 13.9, d: "Bacon, scrambled egg, tomato, cheese and BBQ.", m: "wrap" },
      { n: "Steak Sandwich", p: 23.9, d: "Scotch fillet, tomato, caramelised onion and lettuce with chips and BBQ sauce.", m: "steak" },
      { n: "B.L.A.T", p: 19.5, d: "Bacon, lettuce, avocado and tomato on Turkish bread with salad or chips.", m: "blat" },
    ],
  },
  {
    id: "melts", nav: "Melts", title: "Melts", kicker: "Open & bubbling",
    blurb: "Open melts with the cheese melted right over the top.",
    items: [
      { n: "Hawaiian Melt", p: 13.9, d: "Open melt: ham, pineapple and melted cheese on Turkish bread.", m: "melt", sig: true },
      { n: "Chicken Avocado Melt", p: 13.9, d: "Open melt: grilled chicken, avocado and melted cheese on Turkish bread.", m: "meltChicken" },
      { n: "Breakky Melt", p: 15.5, d: "Open melt: bacon, poached eggs, melted cheese and BBQ on Turkish bread.", m: "meltBreakky" },
      { n: "Grilled Cheese on Toast", p: 5.5, d: "One slice of toast with cheese melted on top.", m: "cheesetoast", tags: ["V"] },
    ],
  },
  {
    id: "bowls", nav: "Bowls & Soup", title: "Bowls & Soup", kicker: "Fork or spoon",
    blurb: "A big Caesar salad bowl, or creamy pumpkin soup with sourdough for dipping.",
    items: [
      { n: "Caesar Salad Bowl", p: 16.9, d: "Chicken, bacon, cos, parmesan, croutons and a poached egg.", m: "caesar" },
      { n: "Creamy Pumpkin Soup", p: 13.5, d: "Served with sourdough bread.", m: "soup" },
    ],
  },
  {
    id: "fish", nav: "Fish & Sides", title: "Fish, Nachos & Sides", kicker: "Crispy & made to share",
    blurb: "Beer-battered barramundi with chips, loaded beef nachos, wedges and a bowl of hot chips.",
    items: [
      { n: "Beer-Battered Barramundi", p: 23.5, d: "Served with chips, salad and tartare sauce.", m: "fish" },
      { n: "Beef Nachos", p: 18.9, d: "Corn chips, homemade beef and bean, melted cheese, sour cream and sweet chilli.", m: "nachos" },
      { n: "Wedges", p: 11.9, d: "With sweet chilli and sour cream.", m: "wedges", tags: ["V"] },
      { n: "Chips", p: 8.9, d: "With tomato sauce.", m: "chips", tags: ["V"] },
    ],
  },
  {
    id: "kids", nav: "Kids", title: "Kids Menu", kicker: "Little appetites",
    blurb: "Smaller plates, same care — made for the next generation of regulars.",
    items: [
      { n: "Kids Breakky", p: 11.5, d: "Bacon, scrambled egg, hash browns and toast.", m: "kidsbreakky" },
      { n: "Kids Pancakes", p: 9.9, d: "Pancake with Nutella and ice cream.", m: "kidspancake" },
      { n: "Kids Fish & Chips", p: 10.9, d: "Chips with one barramundi fish.", m: "kidsfish" },
    ],
  },
  {
    id: "tea", nav: "Tea & Extras", title: "Tea & Extras", kicker: "The finishing touch",
    blurb: "Devonshire tea for slow afternoons, and extras to make any plate your own.",
    items: [
      { n: "Devonshire Tea", p: 13.9, d: "Two scones with jam and whipped cream, with a pot of tea or a small coffee.", m: "scones" },
      { n: "Extras", p: 5, d: "Two hash browns · avocado · mushrooms · grilled halloumi · two eggs · spinach · two bacon rashers.", m: "extras" },
    ],
    note: "Freshly made food & cakes in the display — order and pay at the counter.",
  },
];
