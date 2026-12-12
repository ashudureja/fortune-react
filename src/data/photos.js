import { MENU } from "./menu.js";

/* Photos live in public/img. A photo is named by its path without the ending,
   e.g. "menu/burger" uses public/img/menu/burger.webp and burger.jpg.        */

/* menu dishes that use a photo from the shop banner */
const BANNER = {
  flatwhite: "latte", avotoast: "avocado-sourdough", pancakes: "classic-pancake",
  fritter: "corn-zucchini-fritters", steak: "steak-sandwich", baconroll: "bacon-egg-roll", soup: "soup",
};
export const dishPhoto = (m) => (BANNER[m] ? `specials/${BANNER[m]}` : `menu/${m}`);

/* the big photo that opens each menu section */
export const SECTION_PHOTO = {
  hot: "menu/matcha", cold: "menu/icedcoffee", breakfast: "menu/bigbreakky", pancakes: "specials/classic-pancake",
  burgers: "menu/burger", rolls: "specials/steak-sandwich", melts: "menu/meltBreakky", bowls: "menu/caesar",
  fish: "menu/fish", kids: "menu/kidspancake", tea: "menu/scones",
};

/* the moving row under the Home heading */
export const HOME_ROW = [
  "menu/bigbreakky", "menu/vienna", "specials/classic-pancake", "menu/burger", "specials/latte",
  "menu/benedict", "menu/fish", "menu/scones", "specials/avocado-sourdough", "menu/caesar",
];

/* "What are you craving?" tiles on Home: food sections only */
export const CRAVINGS = MENU.filter((c) => !["hot", "cold", "tea"].includes(c.id));

/* the six signature dishes on Home; prices come straight from the menu */
const priceOf = (m) => MENU.flatMap((c) => c.items).find((item) => item.m === m).p;
export const SIGNATURES = [
  { name: "Flat White", text: "Silky microfoam over our signature three-origin blend.", group: "Hot drinks", m: "flatwhite" },
  { name: "Bacon Eggs Benedict", text: "Baby spinach, crispy bacon, hollandaise and poached eggs on an English muffin.", group: "Breakfast", m: "benedict" },
  { name: "Gourmet Angus Burger", text: "House-made Angus patty, beetroot and caramelised onion, with chips.", group: "Off the grill", m: "burger" },
  { name: "Hawaiian Melt", text: "Open melt: ham, pineapple and melted cheese on Turkish bread.", group: "Melts", m: "melt" },
  { name: "Iced Coffee", text: "Fresh espresso, ice cream and cream over ice.", group: "Cold drinks", m: "icedcoffee" },
  { name: "Big Breakky", text: "Bacon, two eggs, chipolata, roasted tomato, mushroom, hash brown and sourdough.", group: "Breakfast", m: "bigbreakky" },
].map((s) => ({ ...s, price: priceOf(s.m) }));
