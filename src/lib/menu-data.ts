import type { ImgKey } from "./media";

// Names and prices come from the owner's menu-data.md (final). Descriptions come from the printed menus.
export type Diet = "veg" | "nonveg" | "both";

export interface FoodItem {
  name: string;
  diet: Diet;
  price: string;
  desc?: string;
  note?: string;
  photo?: ImgKey;
}

export interface FoodCategory {
  id: string;
  title: string;
  intro?: string;
  items: FoodItem[];
}

const v = (name: string, price: string, desc: string, extra: Partial<FoodItem> = {}): FoodItem => ({
  name,
  diet: "veg",
  price,
  desc,
  ...extra,
});
const n = (name: string, price: string, desc: string, extra: Partial<FoodItem> = {}): FoodItem => ({
  name,
  diet: "nonveg",
  price,
  desc,
  ...extra,
});

export const foodMenu: FoodCategory[] = [
  {
    id: "cold-mezze",
    title: "Cold Mezze and Spreads",
    intro: "Served with your choice of soft pita, crispy pita or olive focaccia.",
    items: [
      v("Confit Garlic Hummus", "310", "A smooth chickpea and tahini dip made richer with slow-cooked garlic, topped with bright ezme, toasted chickpeas, smoked paprika and parsley."),
      v("Mykonos Dip Platter", "625", "A generous spread of hummus, tzatziki and baba ganoush with crisp vegetables, warm pita and green olives — ideal for sharing and dipping."),
      v("Fire-Roasted Baba Ganoush", "325", "Smoky, rustic aubergine dip with a soft, savoury texture, brightened with marinated cherry tomatoes, tart pomegranate, sumac and fresh herbs."),
      v("Tirokafteri", "325", "A creamy, tangy feta and roasted red pepper dip with a gentle chilli kick, finished with hot honey, walnuts and crispy shallots."),
      v("Charred Zucchini Tzatziki", "310", "Cool, tangy yoghurt with cucumber, dill, mint and lemon, topped with smoky charred zucchini and salty Kalamata olives."),
      n("Harissa Chicken Fava", "345", "A smooth yellow split pea and carrot dip with warm spices, topped with charred harissa chicken, parsley and fragrant chilli oil."),
    ],
  },
  {
    id: "salads",
    title: "Salads and Cold Plates",
    items: [
      v("The Fattoush Smash", "310", "A crunchy Mediterranean salad of lettuce, tomato, cucumber, onion, radish and herbs in a tangy, lemony sumac dressing, served inside a crisp pita shell.", { note: "Add herbed chicken 150" }),
      v("Roast Beet and Carrot Salad", "325", "Sweet roasted beetroot and carrots with tangy whipped feta, juicy orange, toasted walnuts and fresh herbs, finished with pomegranate molasses and citrus dressing."),
      n("Charred Chicken and Barley Bowl", "345", "Herb-marinated chargrilled chicken, pearl barley and crunchy chickpeas with roasted peppers, zucchini, cucumber and pickled onions, with a bright herb dressing."),
    ],
  },
  {
    id: "small-plates-veg",
    title: "Small Plates, Veg",
    items: [
      v("Harissa Corn Ribs", "310", "Charred corn with smoky, mildly spicy harissa butter, savoury Parmesan and a squeeze of lime."),
      v("Falafel", "295", "Golden chickpea cutlets with a crisp outside and herby centre, served with nutty tahini, bright zhug and sharp pickled vegetables."),
      v("Charred Broccoli", "345", "Fire-charred broccoli with cool, tangy garlic labneh, crunchy almond dukkah and a light hit of chilli oil."),
      v("Loaded Mediterranean Fries", "295", "Golden fries tossed with sumac and loaded with bright zhug, briny Kalamata olives and crumbled feta, finished with a nutty tahini drizzle."),
      v("Filo and Feta", "345", "Delicate filo pastry baked until golden and flaky, filled with salty feta and almonds, finished with honey and chilli oil."),
      v("Medi Toast", "345", "Toasted baguette topped with rich whipped feta and juicy slow-cooked tomatoes, finished with Kalamata olives and fragrant basil oil."),
      v("Batata Harra", "310", "Golden fried potatoes tossed in house harissa and garlic, with roasted garlic sauce."),
      v("Roasted Mushroom Saganaki", "375", "Oven-roasted oyster and button mushrooms with juicy tomato, oregano and salty feta, served with grilled garlic bread."),
      v("Hot Honey Harissa Paneer", "375", "Golden fried paneer coated in smoky harissa and sweet-hot honey, with toasted sesame and mint."),
      v("Paneer Kubideh", "375", "Paneer and herb kofta, paired with tangy garlic labneh, sharp sumac onions and house hot sauce."),
      v("Mykonos Chakna Plate", "295", "A bar-style mix of crunchy paprika chickpeas, chilli-marinated green olives, spiced pita chips, harissa peanuts and sharp pickled cucumbers — made to go with a drink."),
    ],
  },
  {
    id: "small-plates-non-veg",
    title: "Small Plates, Non-veg",
    items: [
      n("Chicken Shawarma Croquettes", "375", "Crisp golden croquettes filled with tender pulled shawarma chicken, served with smoky garlic aioli and pickled cucumber."),
      n("Turkish Fried Chicken", "375", "Juicy chicken coated in za’atar and sumac, fried until golden, served with cool garlic toum, sharp sumac onions and lemon."),
      n("Sticky Chicken Bites", "375", "Chargrilled chicken thigh glazed with a glossy sweet-spiced pomegranate sauce, balanced with smoky baba ganoush and fresh parsley.", { photo: "stickyChickenBites" }),
      n("Baharat Lamb Meatballs", "425", "Juicy lamb meatballs seasoned with warm Baharat spices, served over tangy whipped feta with sweet confit tomatoes, chilli oil and fresh mint."),
      n("Moroccan Chicken Sambusas", "375", "Crisp parcels filled with warmly spiced minced chicken, paired with harissa, labneh and zhug."),
      n("Greek Lemon Garlic Fish Bites", "425", "Tender chargrilled fish with bright lemon and garlic flavours, served with cool tzatziki, punchy zhug and extra lemon."),
      n("Harissa Fried Prawns", "445", "Juicy prawns coated in seasoned crumbs and fried until golden, drizzled with smoky harissa aioli and parsley."),
      n("Lamb Arayes", "425", "Seasoned minced lamb grilled inside pita until the bread turns crisp and the filling stays juicy, served with creamy garlic toum and crunchy pickled vegetables."),
      n("Crispy Garlic Chilli Calamari", "525", "Tender calamari lightly fried for a crisp coating, tossed in buttery garlic and fresh red chilli, served with garlic dip."),
      n("Chicken Hawashi Pitaco", "375", "Spiced minced chicken cooked inside crisp pita, topped with whipped feta, bright ezme, fresh cabbage slaw and tahini dressing. Pita meets taco!"),
      n("Chermoula Prawn Skillet", "445", "Prawns cooked sizzling hot with garlic and fragrant chermoula butter, cherry tomatoes and parsley, served with grilled garlic bread for dipping."),
      n("Lamb Souvlaki", "425", "Tender lamb skewers chargrilled for a smoky, savoury finish, served with garlic toum, chilli oil, sharp sumac onions, mint and parsley."),
    ],
  },
  {
    id: "flatbreads",
    title: "Flatbreads and Pide",
    items: [
      v("Three-Cheese and Spinach Pide", "425", "A boat-shaped Turkish flatbread filled with garlicky seasoned spinach, mozzarella, feta and cream cheese, baked until golden and bubbling."),
      v("Mediterranean Garden Flatbread", "425", "A colourful flatbread layered with roasted peppers, zucchini, cherry tomatoes, Kalamata olives and feta, finished with fragrant basil oil."),
      v("Charred Mushroom and Garlic Toum Flatbread", "425", "Long-baked flatbread topped with charred oyster and button mushrooms, garlic sauce and melted mozzarella, finished with peppery rocket and pomegranate molasses."),
      n("PiliPili Chicken Pide", "525", "A Turkish-style boat-shaped flatbread topped with spicy PiliPili chicken, tomato sauce, cream cheese and mozzarella, baked until bubbling."),
      n("Lamb and Caramelised Onion Flatbread", "575", "Long-baked flatbread topped with tender slow-cooked lamb and deeply caramelised onions, finished with nutty tahini, mint and sumac."),
      n("Baharat Chicken Pide", "525", "A richly spiced Baharat chicken mince pide with roasted peppers, mozzarella and labneh, balanced with pickled red onion, bright zhug and parsley."),
    ],
  },
  {
    id: "grills",
    title: "Grilled to Perfection",
    items: [
      v("Charred Paneer and Pineapple Skewers", "395", "Chargrilled paneer and juicy pineapple with smoky edges, paired with house mango chutney, herbed couscous and roasted vegetables."),
      n("Mykonos Rotisserie Chicken", "575", "Half a rotisserie chicken seasoned with PiliPili spices, served with hummus, garlic toum, charred lemon, sumac onions, grilled vegetables and warm pita."),
      n("Classic Chicken Shawarma Plate", "445", "Tender slow-roasted chicken shawarma with warm pita, creamy hummus, garlicky toum, crunchy pickles and fries."),
      n("Turkish Lamb Adana Kebab", "525", "Juicy minced lamb kebab seasoned with warm spices and grilled over high heat, served with flatbread, fresh ezme, garlic toum, Shirazi salad and sumac onions."),
      n("Ras El Hanout Lamb Chops", "525", "Tender lamb chops rubbed with aromatic Ras el Hanout and chargrilled for a smoky crust, served with mint chimichurri, garlic labneh, spiced wedges and grilled vegetables.", { photo: "rasElHanoutLambChops" }),
      n("Samak Harra", "525", "Chargrilled fish with a savoury, spicy harissa and herb sauce, topped with toasted almonds and served with roast potatoes and grilled vegetables."),
      n("Mixed Grill Platter", "1795", "A generous selection of rotisserie chicken, Adana kebab, grilled fish and lemon-garlic prawns, with warm pita, grilled vegetables, hummus, toum, amba and ezme for dipping and sharing."),
    ],
  },
  {
    id: "mains",
    title: "Mains",
    items: [
      v("Vegetable Moussaka", "425", "Layers of roasted aubergine, potato and zucchini with a rich tomato sauce and béchamel, baked with mozzarella and Parmesan until golden."),
      v("Mushroom and Spinach Rice Bake", "465", "Saffron rice baked with garlicky mushrooms, spinach and feta, topped with melted mozzarella and Parmesan crumbs, with dill and mint."),
      v("Chickpea and Root Vegetable Tagine", "425", "Slow-braised root vegetables and chickpeas cooked with warm spices and lemon, served with herbed couscous and toasted almonds."),
      n("Baked Chicken and Rice (Tavuk Kapama)", "545", "Chicken and aromatic rice slow-baked together with vegetables, topped with herbs and crisp shallots and served with cool garlic yoghurt."),
      n("Slow-Roasted Lamb Shoulder", "575", "Slow-roasted lamb cooked until pull-apart tender, served with smoky potato and aubergine purée, pomegranate jus, confit shallots and mint."),
      n("Moroccan Chicken Tagine", "495", "Chicken slowly cooked with lemon, green olives, saffron and herbs until tender, served with warm herbed couscous."),
    ],
  },
  {
    id: "pastas",
    title: "Pastas",
    items: [
      v("Truffle Mushroom Pasta", "445", "Pasta tossed with roasted mixed mushrooms in a light, savoury truffle cream, finished with Parmesan and crisp breadcrumbs. Fettuccine or penne.", { note: "Add chicken 150 or prawn 150" }),
      n("Slow-Cooked Lamb Fettuccine", "525", "Silky fettuccine tossed with tender pulled lamb shoulder in a tomato and vegetable sauce, with Parmesan and fresh herbs."),
      n("Mediterranean Seafood Spaghetti", "545", "Spaghetti with prawns and calamari, garlic, red chilli and cherry tomatoes in a light white wine sauce."),
      v("Walnut Pesto", "445", "Pasta coated in fragrant basil and walnut pesto with sweet slow-cooked cherry tomatoes, Parmesan and lemon. Fettuccine or penne.", { note: "Add chicken 150 or prawn 150" }),
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      v("Saffron Pilaf", "175", "Fragrant rice cooked with butter and saffron, finished with fresh herbs."),
      v("Garlic Herb Fries", "175", "Golden fries tossed in garlic butter and parsley, finished with Parmesan."),
      v("Herbed Couscous", "225", "Light, fluffy couscous tossed with garlic, parsley, mint and toasted almonds."),
      v("House Pita", "175", "Fresh-baked pita, soft or crispy. Two pieces per portion."),
    ],
  },
  {
    id: "glocal",
    title: "Glocal Fave Short Eats",
    items: [
      v("Bang Bang Cauliflower", "325", "Golden fried cauliflower coated in a rich, creamy and spicy sauce, finished with sesame and spring onions."),
      v("Korean Crispy Potatoes", "295", "Golden fries coated in a sweet-spicy gochujang butter glaze, topped with melted mozzarella, sesame and spring onions."),
      v("Makhani Corn and Cheese Cigars", "325", "Golden pastry cigars filled with sweet corn, makhani sauce, mozzarella and kasuri methi, served with mint chutney."),
      v("Tapioca Cheese Vada", "295", "Crisp tapioca and potato vada with a molten mozzarella centre, served with smoky tomato chutney."),
      n("Crispy Green Chilli Chicken", "375", "Golden fried chicken coated in a glossy green chilli glaze that is sweet, savoury and gently spicy rather than fiery."),
      n("Tandoori Butter Wings", "375", "Charred tandoori wings coated in rich brown butter makhani, topped with sharp pickled onions and chaat masala."),
      n("Thai Chilli Prawns", "425", "Golden prawns tossed in a glossy Thai chilli glaze with sweet, tangy notes and gentle heat, lifted with basil and toasted sesame."),
      n("Pepper Garlic Lamb", "425", "Tender lamb tossed with cracked black pepper, fragrant curry leaves and crisp garlic."),
    ],
  },
  {
    id: "bowls",
    title: "Comfort Bowls",
    items: [
      { name: "Chukka Bowl", diet: "both", price: "425 | 475", note: "Paneer | Chicken", desc: "Ghee rice served with bold South Indian-style chukka masala, crisp shallots and fried curry leaves." },
      { name: "Thai Basil Rice Bowl", diet: "nonveg", price: "345 | 395", note: "Mushroom | Chicken, with fried egg", desc: "Steamed jasmine rice tossed with aromatic Thai basil chicken or mushroom, a fried egg and crisp garlic." },
      { name: "Thai Coconut Curry Noodle Bowl", diet: "both", price: "425 | 475", note: "Mushroom | Chicken", desc: "Noodles in a fragrant red coconut curry with gentle chilli warmth, tender bok choy and crisp shallots." },
      { name: "Burnt Garlic Rice Bowl", diet: "both", price: "345 | 395", note: "Paneer | Chicken", desc: "Wok-tossed rice packed with toasted garlic flavour, paired with teriyaki paneer or chicken and finished with sesame and spring onions." },
      { name: "Drunken Noodle Bowl", diet: "both", price: "345 | 395", note: "Paneer | Chicken", desc: "Wide rice noodles wok-tossed with garlic, fresh chilli, Thai basil, onions and peppers. Contains soy sauce." },
    ],
  },
  {
    id: "desserts",
    title: "Decadent Desserts",
    items: [
      n("Sticky Date Pudding", "295", "Warm, soft sticky date pudding with deep caramel notes, spiced orange butterscotch and cold vanilla ice cream.", { photo: "stickyDatePudding" }),
      v("Labneh and Fig Cheesecake", "295", "Tangy, silky labneh cheesecake paired with honey-balsamic blistered figs and nutty oat crumble.", { photo: "labnehFigCheesecake" }),
      v("Baklava Tres Leches", "295", "Crispy pastry sheets layered with a pistachio and cardamom cream, soaked in cardamom and rose milk, topped with pistachios and honey.", { photo: "baklavaTresLeches" }),
      n("Espresso Martini Tiramisu", "345", "A coffee-forward tiramisu layered with mascarpone and vodka-coffee soaked sponge, finished with a dusting of cocoa.", { note: "Contains alcohol" }),
      n("Chocolate Lava Cake", "295", "Warm chocolate fondant with a rich molten centre, served with cold vanilla ice cream.", { photo: "chocolateLavaCake" }),
      n("Lemon and Basil Panna Cotta", "325", "Silky lemon and basil panna cotta with bright lemon curd, pistachios and crisp dehydrated lemon.", { photo: "lemonBasilPannaCotta" }),
    ],
  },
];

export interface BarItem {
  name: string;
  price: string;
  desc?: string;
  photo?: ImgKey;
}

export interface BarCategory {
  id: string;
  title: string;
  intro?: string;
  compact?: boolean;
  items: BarItem[];
}

const d = (name: string, price: string, desc?: string, photo?: ImgKey): BarItem => ({
  name,
  price,
  ...(desc ? { desc } : {}),
  ...(photo ? { photo } : {}),
});

export const barMenu: BarCategory[] = [
  {
    id: "signature-cocktails",
    title: "Signature Cocktails",
    items: [
      d("Hibiscus Ember", "750", "Hibiscus tequila, cucumber-thyme and jalapeño brine, passionfruit and sea salt air.", "hibiscusEmber"),
      d("Aegean Blaze", "750", "Tequila, chilli and mango brine, caramel."),
      d("Mykonos Gold", "650", "Tequila, pickled pineapple brine, clarified pineapple juice.", "mykonosGold"),
      d("Mykonos G&T", "700", "Gin, kaffir and coconut cordial, acid blend and coconut foam."),
      d("Athens Blush", "650", "Gin, clarified watermelon and strawberry juice, cranberries."),
      d("Spice Route", "750", "Vodka, galangal, bird's eye chilli, acid blend and kaffir leaves."),
      d("Barrel & Salt", "700", "Whiskey, caramel, sea salt and Angostura bitters.", "barrelAndSalt"),
      d("Coral Frost", "500", "White rum, lime puree, blue spirulina and simple syrup."),
      d("Lychee Ember", "700", "Fig brandy, apricot liqueur, basil syrup and lychee juice.", "lycheeEmber"),
      d("Mediterranean Sangria (red/white)", "700", "Wine, Mediterranean spices, brandy and fruit popsicle."),
    ],
  },
  {
    id: "classics-shots",
    title: "Classics and Shots",
    items: [
      d("Twisted LIIT", "900", "Vodka, white rum, Cointreau, gin, tequila and cola foam."),
      d("Paloma", "600", "Tequila, grapefruit juice, lime juice and salt."),
      d("Negroni", "500", "Gin, Campari, sweet vermouth."),
      d("Manhattan", "500", "Whiskey, sweet vermouth, Angostura bitters."),
      d("Whiskey Sour", "550", "Whiskey, lime juice, simple syrup, egg (optional)."),
      d("Dirty Martini", "570", "Gin, vermouth, olive brine."),
      d("Jagerbombs", "750", "Jägermeister, Red Bull."),
      d("B52", "475", "Coffee liqueur, Irish cream and orange liqueur."),
    ],
  },
  {
    id: "zero-proofs",
    title: "Signature Zero Proofs",
    intro: "No alcohol.",
    items: [
      d("Melon & Berry Kiss", "350", "Fresh watermelon chunks, basil leaves, strawberries and cranberry juice."),
      d("High Tide", "390", "Frozen pineapple, blue spirulina, in-house mint syrup."),
      d("Zero G&T", "380", "Zero-proof gin, passion fruit and sonic."),
      d("Mango Cloud", "360", "Mango juice, in-house passion fruit syrup, cream."),
      d("Cocao Wave", "420", "Freshly brewed coffee, maple syrup, whipped cream, cocoa dust."),
    ],
  },
  { id: "blended-scotch", title: "Blended Scotch Whiskey", compact: true, items: [d("Teachers Highland Cream", "400"), d("Dewars White Label", "410"), d("Dewars 12 Yrs", "470"), d("Chivas Regal 12 Yrs", "550"), d("Monkey Shoulder", "570"), d("Chivas 18 Yrs", "750"), d("Chivas 15 Yrs", "600")] },
  { id: "single-malt", title: "Single Malt", compact: true, items: [d("Bowmore 12 Yrs", "650"), d("Glenlivet 12 Yrs", "700"), d("Singleton 12 Yrs", "800"), d("Aberfeldy Highland 12 Yrs", "850"), d("Glenfiddich 15 Yrs", "900"), d("Glenfiddich 12 Yrs", "700"), d("Talisker 10 Yrs", "720")] },
  { id: "irish-american", title: "Irish and American Whiskey", compact: true, items: [d("Jameson", "400"), d("Jim Beam White", "430"), d("Jack Daniels Old No.7", "590"), d("JD Gentleman Jack", "790"), d("Makers Mark", "750"), d("Woodford Reserve", "750")] },
  { id: "vodka", title: "Vodka", compact: true, items: [d("Absolut", "375"), d("Absolut Citron", "410"), d("Absolut Lime", "410"), d("Absolut Grapefruit", "410"), d("Haku", "570"), d("Belvedere", "550"), d("Grey Goose", "550"), d("Stolichnaya", "450")] },
  { id: "gin", title: "Gin", compact: true, items: [d("Beefeater", "390"), d("Bombay Sapphire", "410"), d("Botanist", "720"), d("Roku", "650"), d("Hendricks", "600")] },
  { id: "rum", title: "Rum", compact: true, items: [d("Bacardi Carta Blanca", "350"), d("Bacardi Anejo Quatro", "470"), d("Bacardi Ocho", "450"), d("Bacardi Black", "375"), d("Old Monk", "325")] },
  { id: "tequila", title: "Tequila", compact: true, items: [d("Camino Gold", "530"), d("Camino Bianco", "550")] },
  { id: "brandy", title: "Brandy", compact: true, items: [d("Martel VS", "650"), d("Hennessy VSOP", "820")] },
  { id: "beers", title: "Beers", compact: true, items: [d("Imported Beer Can", "650"), d("Domestic Pint", "280")] },
  { id: "liqueurs", title: "Liqueurs", compact: true, items: [d("Jägermeister", "540"), d("Cointreau", "540"), d("Zappa", "490"), d("Amarula", "590"), d("Martini Rosso", "359"), d("Lillet Bianco", "350"), d("Malibu", "370")] },
  { id: "wines", title: "Wines", intro: "By glass / bottle.", compact: true, items: [d("Domestic Red Wines", "690 / 4990"), d("Imported Red Wines", "6400"), d("Domestic White Wines", "690 / 4990"), d("Imported White Wines", "6400")] },
  { id: "sparkling", title: "Sparkling Wines", compact: true, items: [d("Moet & Chandon Brut Champagne", "28990"), d("Jacobs Creek Chardonnay Pinot Noir Sparkling", "9990"), d("Zonin Prosecco", "7990")] },
  { id: "aerated", title: "Aerated Beverages", compact: true, items: [d("Soft Beverages Can", "170"), d("Tonic Water", "150"), d("Ginger Ale", "150"), d("Ginger Beer", "190"), d("Soda", "120"), d("Kombucha", "250"), d("Mineral Water", "100"), d("Fresh Seasonal Juice", "210"), d("Fresh Lime Soda", "175"), d("Fresh Lime Water", "150"), d("Red Bull", "210"), d("Packaged Juices", "175")] },
];

function matches(text: string, query: string): boolean {
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

// Veg only keeps vegetarian dishes and dishes that come with a vegetarian choice.
export function filterFood(menu: FoodCategory[], opts: { vegOnly: boolean; query: string }): FoodCategory[] {
  return menu
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          (!opts.vegOnly || item.diet !== "nonveg") &&
          (opts.query.trim() === "" || matches(`${item.name} ${item.desc ?? ""}`, opts.query)),
      ),
    }))
    .filter((cat) => cat.items.length > 0);
}

export function filterBar(menu: BarCategory[], query: string): BarCategory[] {
  return menu
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) => query.trim() === "" || matches(`${item.name} ${item.desc ?? ""}`, query),
      ),
    }))
    .filter((cat) => cat.items.length > 0);
}
