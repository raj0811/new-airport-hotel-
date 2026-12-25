import type { CategoryId } from "./categories";
import photos from "./photos.json";

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  veg: boolean;
  category: CategoryId;
  description?: string;
  photo?: (typeof photos)[number];
  available: boolean;
  /** "unverified": from a public listing, not confirmed by the restaurant. */
  priceStatus: "unverified" | "verified";
};

/* Rows are "Name price", separated by ";". A trailing "*" marks a non-veg dish. */
const raw: [CategoryId, string][] = [
  ["soups", "Veg Manchow Soup 200;Veg Mushroom Soup 200;Veg Hot and Sour Soup 200;Veg Lung Fung Soup 200;Veg Sweet Corn Soup 200;Veg Clear Soup 175;Veg Noodles Soup 175;Veg Lemon Coriander Soup 220;Tomato Soup without Cream 240;Drumstick Soup (450 ml) 250;Chicken Manchow Soup 225*;Chicken Clear Soup 200*;Chicken Hot and Sour Soup 225*;Chicken Mushroom Soup 225*;Chicken Lung Fung Soup 225*;Chicken Sweet Corn Soup 225*;Chicken Noodles Soup 225*;Chicken New Airport Royal Soup 285*;Double Chicken Hot and Sour Soup 280*;Chicken Pepper Soup 250*"],
  ["salads", "Green Salad 120;Tomato Salad 105;Kakdi Salad 105;Mix Veg Salad 150"],
  ["veg-starters", "Paneer Chilli Dry 335;Veg Crispy Dry 390;Paneer Crispy Dry 390;Veg Manchurian Dry 290;Gobhi Manchurian Dry 290;Veg Chilli Dry 290;Veg Schezwan Dry 315;Veg Garlic and Ginger Dry 335;Mushroom Chilli Dry 315;Mushroom Manchurian Dry 315;Mushroom Schezwan Dry 350;Paneer Manchurian Dry 335;Paneer Tikka Chilli Dry 390;Paneer Schezwan Dry 390;Veg Garlic Dry 315"],
  ["tandoori", "Tandoori Paneer Tikka (6 pieces) 390;Tandoori Paneer Shahi Tikka (6 pieces) 450;Tandoori Paneer Pahadi Tikka (6 pieces) 450;Tandoori Chicken 390*;Tandoori Chicken Tikka (6 pieces) 390*;Tandoori Chicken Schezwan 510*;Tandoori Chicken Reshmi Kabab (6 pieces) 390*;Tandoori Chicken Schezwan Tikka (6 pieces) 510*;Tandoori Chicken Pahadi Tikka (6 pieces) 430*;Tandoori Chilli Chicken 640*;Tandoori Chicken Malai Kabab (6 pieces) 430*;Tandoori Chicken Banjara Kabab (6 pieces) 545*;Tandoori Chicken Zafrani Lazeez Kabab (6 pieces) 475*;Tandoori Chicken Leg (1 piece) 315*;Tandoori Chicken Leg Schezwan (1 piece) 410*;Tandoori Chicken Garlic Kabab (6 pieces) 545*;Tandoori Chicken Kalimiri Kabab (6 pieces) 545*;Tandoori Chicken Hangama Kabab 465*;Tandoori Chicken Golden 430*;Tandoori Chicken Arbi 420*"],
  ["chicken-starters", "Chicken Lollipop Dry (6 pieces) 390*;Chicken Lollipop Schezwan Dry (6 pieces) 510*;Chicken Crispy Dry 510*;Chicken Chilli Dry 315*;Chicken 65 Dry 375*;Chicken Dragon Dry 485*;Chicken Manchurian Dry 290*;Chicken Honey Chilli Dry 390*;Chicken Ginger Dry 430*;Chicken Salt and Pepper Dry 510*;Chicken Green Lemon Sauce 430*;Chicken Shanty Sticks (6 pieces) 580*;Chicken Garlic Dry 430*;Chicken Schezwan Dry 350*;Chicken Red Chilli Dry 715*;Chicken Korean Dry 580*;Chicken Chilli Basil Sauce 545*;Chicken Barbeque Dry 485*;Chicken Honey Crispy 545*;Chicken Roast Schezwan Dry 510*;Chicken Oyster Chilli Dry 465*;Chicken Dips N Chilli 510*;Mutton Chilli Dry 1355*"],
  ["seafood", "Prawns Plain Fry 580*;Prawns Masala Fry (12 pieces) 485*;Prawns Chilli Dry 510*;Prawns Manchurian Dry 485*;Prawns Crispy Dry 580*;Prawns Butter Garlic Sauce 485*;Prawns Schezwan Dry 485*;Prawns Garlic and Ginger Dry 465*;Soya Garlic Prawns Dry 380*;Prawns Barbeque Dry 380*;Prawns Kadai 580*;Prawns Chilli Gravy 485*;Prawns Manchurian Gravy 485*;Prawns Schezwan Gravy 525*;Prawns Garlic and Ginger Gravy 525*"],
  ["veg-main", "Paneer Butter Masala 295;Paneer Tikka Masala 335;Dal Fry 195;Sev Tomato 215;Paneer Bhurji 310;Veg Kadai 290;Aloo Matar 195;Veg Hyderabadi 295;Paneer Palak Fry 270;Veg Makhanwala 390;Veg Jaipuri 360;Veg Afghani 340;Veg Handi 425;Veg Kolhapuri 290;Mixed Veg 195;Navratan Korma 335;Aloo Gobhi 195;Aloo Tomato Fry 195;Aloo Palak Fry 195;Aloo Jeera 155;Dal Tadka 235;Special Ghee Dal Fry 390;Tomato Masala 195;Paneer Cheese Masala 395;Paneer Kadai 360;Paneer Makhanwala 350;Matar Paneer 215;Paneer Angara 390;Paneer Mushroom Kadai 405;Paneer Mushroom Masala 425;Paneer Kolhapuri 310;Paneer Hyderabadi 335;Paneer Handi 425;Paneer Afghani 350;Dal Kolhapuri 270;Healthy Palak Dal 350;Dal Masala 350"],
  ["chicken-main", "Boneless Butter Chicken 430*;Chicken Mughlai 310*;Boneless Chicken Salli Boti 390*;Boneless Chicken Angara 445*;Murgh Musallam 1160*;Boneless Chicken Lazeez 430*;Chicken Kolhapuri 315*;Boneless Chicken Lajawab 485*;Boneless Chicken Chatpata 430*;Boneless Afghani Chicken 390*;Chicken Peshawari 445*;Boneless Chicken Tikka Masala 445*;Boneless Chicken Hyderabadi 390*;Chicken Masala Fry 290*;Chicken Korma 290*;Boneless Chicken Malvani 430*;Boneless Chicken Dabba Gosht 485*;Boneless Chicken Tikka Handi 540*;Chicken Kadai 430*;Chicken Palak Fry 315*;Chicken Arbi Kaju Masala 390*;Chicken Leg Tandoori Masala 485*;Boneless Chicken Nargisi 445*;Boneless White Chicken 390*;Chicken Do Pyaaza 305*;Chicken Handi 485*;Chicken Taloja Gravy 775*;Boneless Chicken Mumtaz 775*;Boneless Chicken Zaika 775*;Boneless Chicken Charbagh 1070*;Boneless Chicken Seekh Kabab Masala 390*;Chicken Tawa 680*;Chicken Reshmi 680*;Chicken Murgh Pahadi 1260*;Chicken Malai Korma 430*;Chicken New Airport Boti Masala (15 pieces) 1350*;Chicken Roghan Josh 390*"],
  ["mutton-main", "Mutton Dal Gosht 295*;Boneless Mutton Dabba Gosht 580*;Mutton Masala Fry 300*;Mutton Kolhapuri 335*;Mutton Do Pyaaza 390*;White Mutton 430*;Mutton Arbi 445*;Mutton Dahiwala 355*;Mutton Korma 335*;Mutton Mughlai 390*;Mutton Rogan Josh 510*;Mutton Tawa 835*;Mutton Kadai 485*;Mutton Palak Fry 390*;Boneless Mutton Angara 635*;Mutton Bhuna Fry (10 pieces) 1160*;Mutton Handi 485*;Boneless Mutton Makhani 540*;Mutton Chapata 445*;Boneless Mutton Hyderabadi 555*;Boneless Mutton Salli Boti 555*;Mutton New Airport Boti Masala (15 pieces) 1940*;Mutton Afghani 445*"],
  ["breads", "Wheat Tandoori Roti with Butter 55;Wheat Tandoori Roti 40;Naan 65;Naan with Butter 85;Garlic Naan 110;Garlic Naan with Butter 160;Cheese Naan 125;Cheese Naan with Butter 185;Cheese Garlic Naan with Butter 145;Tandoori Paratha 65;Tandoori Paratha with Butter 100;Chapati 30;Special Chapati 50;Special Chapati with Butter 55;Chapati Paratha 75;Chapati Paratha with Butter 85;Tandoori Roti with Butter 45;Tandoori Roti 40;Kulcha 75;Kulcha with Butter 115"],
  ["biryani", "Chicken Biryani 255*;Mutton Biryani 390*;Chicken Tikka Biryani 545*;Veg Biryani 275;Paneer Biryani 315;Paneer Tikka Biryani 390;Egg Biryani 295*;Chicken Arbi Biryani 630*;Chicken Taloja Biryani with Bone 715*;Chicken Arbi Biryani with Bone 485*;Mutton Arabi Biryani 775*;Prawns Biryani 545*"],
  ["rice", "Jeera Rice 195;Steamed Rice 105;Biryani Rice 105;Veg Pulao 390;Paneer Pulao 275;Green Peas Pulao 255;Dal Khichadi with Papad 335;Dal Khichadi Tadka with Papad 360;Palak Khichadi 320;Palak Khichadi with Tadka 360;Egg Pulao 275*;Chicken Pulao 255*;Chicken Tikka Schezwan Pulao 430*;Chicken Arabian Rice 1070*;Chicken Kebsa Rice 1355*;Kheema Pulao 390*;Mutton Pulao 390*;Mutton Arabian Rice 1460*;Prawns Pulao 430*"],
  ["fried-rice", "Veg Fried Rice 255;Veg Schezwan Fried Rice 290;Veg Triple Fried Rice 465;Veg Manchurian Fried Rice 335;Paneer Triple Fried Rice 525;Veg Chilli Fried Rice 375;Veg Combination Schezwan Fried Rice 315;Mushroom Fried Rice 295;Paneer Fried Rice 315;Veg Combination Fried Rice 275;Paneer Schezwan Fried Rice 350;Chicken Fried Rice 295*;Chicken Schezwan Fried Rice 335*;Chicken Triple Fried Rice 525*;Chicken Chopper Fried Rice 625*;Chicken Combination Fried Rice 335*;Chicken Manchurian Fried Rice 450*;Chicken Combination Schezwan Fried Rice 390*;Chicken Sapo Fried Rice 545*;Chicken Tikka Schezwan Fried Rice 490*;Chicken Korean Fried Rice 350*;Chicken Singapore Fried Rice 390*;Chicken Hong Kong Fried Rice 390*;Chicken Tikka Fried Rice 490*;Chicken Burnt Garlic Fried Rice 375*;Chicken Chilli Fried Rice 450*;Chicken Red Burnt Chilli Fried Rice 445*;Chicken Pot Fried Rice 445*;Chicken Special Royal Fried Rice 490*;Chicken Malaysian Fried Rice 525*;Egg Fried Rice 275*;Egg Schezwan Fried Rice 315*;Egg Manchurian Fried Rice 410*;Egg Triple Fried Rice 525*;Mutton Fried Rice 465*;Mutton Schezwan Fried Rice 525*;Prawns Fried Rice 450*;Prawns Combination Fried Rice 465*;Prawns Schezwan Fried Rice 510*;Prawns Triple Fried Rice 625*;Prawns Chilli Fried Rice 570*;Prawns Combination Schezwan Fried Rice 425*;Prawns Manchurian Fried Rice 545*"],
  ["noodles", "Veg Hakka Noodles 265;Veg Schezwan Noodles 315;Veg Triple Noodles 465;Veg American Chopsuey 335;Veg Singapuri Noodles 350;Veg Hongkong Noodles 350;Veg Manchurian Noodles 390;Chicken Hakka Noodles 315*;Chicken Schezwan Noodles 350*;Chicken Manchurian Noodles 430*;Chicken American Chopsuey 430*;Chicken Triple Noodles 525*;Chicken Singapuri Noodles 410*;Chicken Hongkong Noodles 410*;Egg Hakka Noodles 280*;Egg Manchurian Noodles 335*;Egg Triple Noodles 525*;Egg Schezwan Noodles 315*;Prawns Hakka Noodles 465*;Prawns Schezwan Noodles 490*;Prawns American Chopsuey 580*;Prawns Triple Noodles 575*"],
  ["chinese-main", "Veg Manchurian Gravy 255;Mushroom Chilli Gravy 335;Mushroom Manchurian Gravy 320;Mushroom Schezwan Gravy 375;Gobhi Manchurian Gravy 295;Paneer Chilli Gravy 335;Paneer Manchurian Gravy 350;Paneer Tikka Chilli Gravy 390;Paneer Schezwan Gravy 390;Veg Chilli Gravy 255;Veg Garlic and Ginger Gravy 315;Chicken Chilli Gravy 315*;Chicken Manchurian Gravy 335*;Chicken Lollipop Gravy (6 pieces) 525*;Chicken Garlic Gravy 315*;Chicken Ginger Gravy 315*;Chicken Garlic and Ginger Gravy 350*;Chicken 65 Gravy 335*;Chicken Dragon Gravy 390*;Chicken Chilli with Bone Gravy 430*;Chicken Dips and Chilli Gravy 445*;Chicken Oyster Chilli Gravy 465*;Chicken Schezwan Gravy 390*"],
  ["sandwiches", "Veg Sandwich 240;Veg Grilled Sandwich 305;Veg Cheese Sandwich 290;Veg Cheese Grilled Sandwich 325;Veg Club Sandwich 345;Veg Cheese Club Sandwich 390;Paneer Grilled Sandwich 365;Paneer Cheese Grilled Sandwich 400;Egg Sandwich 200*;Egg Grilled Sandwich 265*;Egg Cheese Sandwich 255*;Egg Cheese Grilled Sandwich 325*;Omelette Sandwich 200*;Omelette Grilled Sandwich 265*;Omelette Cheese Sandwich 245*;Omelette Cheese Grilled Sandwich 305*;Chicken Sandwich 290*;Chicken Grilled Sandwich 325*;Chicken Cheese Sandwich 305*;Chicken Cheese Grilled Sandwich 370*;Chicken Club Sandwich 445*;Chicken Cheese Club Sandwich 490*;Chicken Tikka Grilled Sandwich 490*;Chicken Tikka Cheese Grilled Sandwich 525*;Mutton Sandwich 405*;Mutton Cheese Sandwich 445*;Mutton Grilled Sandwich 490*;Mutton Cheese Grilled Sandwich 505*;Mutton Club Sandwich 490*;Mutton Cheese Club Sandwich 525*"],
  ["snacks", "Egg Boiled (2 eggs) 115*;Egg Omelette 120*;Masala Egg Omelette 165*;Egg Half Fry 120*;Egg Bhurji 245*;Mutton Keema 240*;Mutton Keema Fry 285*;Mutton Keema Ghotala 325*"],
  ["accompaniments", "Plain Curd 115;Masala Papad 105;Roasted Papad 65;Fried Papad 65;Pineapple Raita 145;Boondi Raita 120;Veg Raita 105"],
  ["desserts", "Caramel Custard 115;New Airport Falooda 425;Royal Falooda 305;Kesar Falooda 345;Kulfi Falooda 345;Dry Fruit Falooda 400;Butterscotch Falooda 325;Chocolate Falooda 345;Siraji Falooda 325;Seasonal Mango Falooda 600;Seasonal Strawberry Falooda 490;Matka Rabdi 170;Fruits Salad 225"],
  ["beverages", "Fresh Lime Juice 75;Fresh Lime Soda 145;Buttermilk 85;Salted Lassi 165;Sweet Lassi 165;Mango Lassi 200;Seasonal Mango Lassi 305;Mara Mari Lassi 250;Shikanji Sarbat 105;Ginger Lemon 105;Ginger Lemon Soda 180;Cold Coffee Milkshake 290;Kesar Pista Milkshake 470;Badam Milkshake 425;Dry Fruits Milkshake 545;Rose Milkshake 305;Vanilla Milkshake 370;Chocolate Milkshake 325;Strawberry Milkshake 370;Apple Milkshake 325;Banana Milkshake 345;Pineapple Milkshake 370;Chickoo Milkshake 445;Sitaphal Milkshake 320;Seasonal Sitaphal Milkshake 570;Seasonal Sitaphal Cream Milkshake 600;Seasonal Strawberry Milkshake 525;Seasonal Strawberry Cream Milkshake 600;Seasonal Fresh Mango Milkshake 600;Orange Juice 225;Mosambi Juice 225;Pineapple Juice 225;Grapes Juice 225;Apple Juice 250;Watermelon Juice 245;Pomegranate Juice 200;Seasonal Mango Juice 345;Ganga Jamuna Juice 225;Ganga Jamuna Saraswati Juice 225;Mara Mari Juice 225;Cocktail Juice 265"],
];

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* Short descriptions, written for this site and kept to what the dish name states. */
const descriptions: Record<string, string> = {
  "chicken-biryani": "Spiced basmati rice layered with chicken.",
  "mutton-biryani": "Spiced basmati rice layered with mutton.",
  "chicken-crispy-dry": "Crisp-fried chicken tossed Indo-Chinese style.",
  "chicken-mughlai": "Chicken in a Mughlai-style gravy.",
  "boneless-chicken-salli-boti": "Boneless chicken pieces finished with crisp potato straws.",
  "tandoori-chicken": "Marinated chicken cooked in the tandoor.",
  "boneless-butter-chicken": "Boneless chicken in a buttery tomato gravy.",
  "caramel-custard": "Set custard with caramel.",
  "tandoori-chicken-tikka-6-pieces": "Six boneless pieces from the tandoor.",
  "tandoori-paneer-tikka-6-pieces": "Six pieces of marinated paneer from the tandoor.",
  "chicken-handi": "Chicken in gravy, handi style.",
  "boneless-chicken-hyderabadi": "Boneless chicken in a Hyderabadi-style gravy.",
  "naan-with-butter": "Tandoor bread brushed with butter.",
  "garlic-naan": "Tandoor bread with garlic.",
  "chicken-fried-rice": "Wok-tossed rice with chicken.",
  "chicken-hakka-noodles": "Wok-tossed noodles with chicken.",
  "royal-falooda": "A chilled layered falooda glass.",
  "chicken-new-airport-boti-masala-15-pieces": "The house-named boti masala, 15 pieces, made to share.",
  "mutton-new-airport-boti-masala-15-pieces": "The house-named boti masala, 15 pieces, made to share.",
};

const photoFor: Record<string, string> = {
  "chicken-biryani": "chicken-biryani",
  "mutton-biryani": "mutton-biryani",
  "boneless-butter-chicken": "butter-chicken",
  "chicken-mughlai": "mughlai-chicken",
  "tandoori-chicken": "tandoori-chicken",
  "tandoori-chicken-tikka-6-pieces": "chicken-tikka",
  "tandoori-paneer-tikka-6-pieces": "paneer-tikka",
  "chicken-crispy-dry": "chicken-crispy",
  "naan": "naan",
  "chicken-fried-rice": "fried-rice",
  "veg-hakka-noodles": "noodles",
  "caramel-custard": "caramel-custard",
  "royal-falooda": "falooda",
};

export const photo = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown photo ${id}`);
  return p;
};

/** Add an item id here to show it as sold out. */
const soldOut = new Set<string>([]);

export const menu: MenuItem[] = raw.flatMap(([category, rows]) =>
  rows.split(";").map((row) => {
    const match = row.match(/^(.*) (\d+)(\*?)$/);
    if (!match) throw new Error(`Bad menu row: ${row}`);
    const [, name, price, star] = match;
    const id = slug(name);
    return {
      id, name, category,
      price: Number(price),
      veg: !star,
      description: descriptions[id],
      photo: photoFor[id] ? photo(photoFor[id]) : undefined,
      available: !soldOut.has(id),
      priceStatus: "unverified" as const,
    };
  }),
);

export const menuById = new Map(menu.map((m) => [m.id, m]));

export const recommendedIds = [
  "chicken-biryani", "mutton-biryani", "boneless-butter-chicken", "chicken-mughlai", "boneless-chicken-salli-boti",
  "chicken-crispy-dry", "tandoori-chicken", "tandoori-paneer-tikka-6-pieces", "caramel-custard",
];

export const signatureIds = [
  "chicken-biryani", "chicken-crispy-dry", "boneless-butter-chicken", "tandoori-chicken", "chicken-mughlai", "mutton-biryani", "caramel-custard",
];
