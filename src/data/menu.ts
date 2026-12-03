export type MenuItem = {
  id: string; name: string; description: string; price: number;
  category: string; image: string; veg: boolean; bestseller?: boolean;
};
export const categories = [
  "Coffee",
  "Coffee & Add-ons",
  "Cold Blends",
  "Mocktails",
  "Juices & Shakes",
  "All Day Breakfast",
  "Italian Affair",
  "Pizza",
  "Quick Bites",
  "Chinese Empire",
  "Indian Appetizers",
  "Indian Main Course",
  "Indian Breads",
  "Rice & Biryanis",
  "Rouché Combo",
  "Dessert"
];

export const menu: MenuItem[] = [
  {
    "id": "espresso-single-shot",
    "name": "Espresso · Single Shot",
    "description": "Strong, rich shot of freshly brewed coffee",
    "price": 145,
    "category": "Coffee",
    "image": "/images/menu/espresso.webp",
    "veg": true
  },
  {
    "id": "espresso-double-shot",
    "name": "Espresso · Double Shot",
    "description": "Strong, rich shot of freshly brewed coffee",
    "price": 195,
    "category": "Coffee",
    "image": "/images/menu/espresso.webp",
    "veg": true
  },
  {
    "id": "classic-cappuccino-single-shot",
    "name": "Classic Cappuccino · Single Shot",
    "description": "Espresso with steamed milk and creamy foam",
    "price": 210,
    "category": "Coffee",
    "image": "/images/menu/classic-cappuccino.webp",
    "veg": true
  },
  {
    "id": "classic-cappuccino-double-shot",
    "name": "Classic Cappuccino · Double Shot",
    "description": "Espresso with steamed milk and creamy foam",
    "price": 245,
    "category": "Coffee",
    "image": "/images/menu/classic-cappuccino.webp",
    "veg": true
  },
  {
    "id": "caffe-americano",
    "name": "Caffe Americano",
    "description": "Espresso diluted with hot water",
    "price": 145,
    "category": "Coffee",
    "image": "/images/menu/caffe-americano.webp",
    "veg": true
  },
  {
    "id": "vanilla-cappuccino",
    "name": "Vanilla Cappuccino",
    "description": "Creamy cappuccino with vanilla flavour",
    "price": 275,
    "category": "Coffee",
    "image": "/images/menu/vanilla-cappuccino.webp",
    "veg": true
  },
  {
    "id": "hazelnut-cappuccino",
    "name": "Hazelnut Cappuccino",
    "description": "Cappuccino with a nutty hazelnut flavour",
    "price": 275,
    "category": "Coffee",
    "image": "/images/menu/hazelnut-cappuccino.webp",
    "veg": true
  },
  {
    "id": "caffe-latte-vanilla",
    "name": "Caffe Latte Vanilla",
    "description": "Smooth espresso with steamed milk and vanilla",
    "price": 245,
    "category": "Coffee",
    "image": "/images/menu/caffe-latte-vanilla.webp",
    "veg": true
  },
  {
    "id": "caffe-latte",
    "name": "Caffe Latte",
    "description": "Smooth espresso with steamed milk",
    "price": 240,
    "category": "Coffee",
    "image": "/images/menu/caffe-latte.webp",
    "veg": true
  },
  {
    "id": "macchiato",
    "name": "Macchiato",
    "description": "Espresso topped with a touch of milk foam",
    "price": 210,
    "category": "Coffee",
    "image": "/images/menu/macchiato.webp",
    "veg": true
  },
  {
    "id": "hazelnut-latte",
    "name": "Hazelnut Latte",
    "description": "Smooth latte with rich hazelnut flavour",
    "price": 275,
    "category": "Coffee",
    "image": "/images/menu/hazelnut-latte.webp",
    "veg": true
  },
  {
    "id": "flat-white",
    "name": "Flat White",
    "description": "Velvety espresso with finely textured milk",
    "price": 195,
    "category": "Coffee",
    "image": "/images/menu/flat-white.webp",
    "veg": true
  },
  {
    "id": "caffe-mocha",
    "name": "Caffe Mocha",
    "description": "Coffee blended with rich chocolate and milk",
    "price": 245,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/caffe-mocha.webp",
    "veg": true
  },
  {
    "id": "affogato",
    "name": "Affogato",
    "description": "Vanilla ice cream topped with espresso",
    "price": 205,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/affogato.webp",
    "veg": true
  },
  {
    "id": "hot-chocolate",
    "name": "Hot Chocolate",
    "description": "Warm, creamy chocolate drink",
    "price": 245,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/hot-chocolate.webp",
    "veg": true
  },
  {
    "id": "hazelnut-hot-chocolate",
    "name": "Hazelnut Hot Chocolate",
    "description": "Creamy hot chocolate with hazelnut flavour.",
    "price": 275,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/hazelnut-hot-chocolate.webp",
    "veg": true
  },
  {
    "id": "add-on-espresso-shot",
    "name": "Add On – Espresso Shot",
    "description": "Extra shot of freshly brewed espresso.",
    "price": 35,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/add-on-espresso-shot.webp",
    "veg": true
  },
  {
    "id": "cocoa-topping",
    "name": "Cocoa Topping",
    "description": "Rich cocoa topping for added flavour.",
    "price": 25,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/cocoa-topping.webp",
    "veg": true
  },
  {
    "id": "vanilla-flavour",
    "name": "Vanilla Flavour",
    "description": "Sweet vanilla flavour addition",
    "price": 25,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/vanilla-flavour.webp",
    "veg": true
  },
  {
    "id": "hazelnut-flavour",
    "name": "Hazelnut Flavour",
    "description": "Nutty hazelnut flavour addition",
    "price": 35,
    "category": "Coffee & Add-ons",
    "image": "/images/menu/hazelnut-flavour.webp",
    "veg": true
  },
  {
    "id": "ice-americano",
    "name": "Ice Americano",
    "description": "Chilled espresso with water over ice",
    "price": 195,
    "category": "Cold Blends",
    "image": "/images/menu/ice-americano.webp",
    "veg": true
  },
  {
    "id": "ice-cappuccino",
    "name": "Ice Cappuccino",
    "description": "Iced coffee with milk and creamy foam.",
    "price": 245,
    "category": "Cold Blends",
    "image": "/images/menu/ice-cappuccino.webp",
    "veg": true
  },
  {
    "id": "ice-mocha",
    "name": "Ice Mocha",
    "description": "Chilled coffee blended with rich chocolate.",
    "price": 275,
    "category": "Cold Blends",
    "image": "/images/menu/ice-mocha.webp",
    "veg": true
  },
  {
    "id": "vanilla-frape",
    "name": "Vanilla Frape",
    "description": "Creamy blended coffee with vanilla flavour.",
    "price": 275,
    "category": "Cold Blends",
    "image": "/images/menu/vanilla-frape.webp",
    "veg": true
  },
  {
    "id": "caffe-frape",
    "name": "Caffe Frape",
    "description": "Chilled, blended coffee with a creamy texture.",
    "price": 245,
    "category": "Cold Blends",
    "image": "/images/menu/caffe-frape.webp",
    "veg": true
  },
  {
    "id": "dark-frape",
    "name": "Dark Frape",
    "description": "Rich, chilled blended coffee.",
    "price": 255,
    "category": "Cold Blends",
    "image": "/images/menu/dark-frape.webp",
    "veg": true
  },
  {
    "id": "hazelnut-frape",
    "name": "Hazelnut Frape",
    "description": "Creamy blended coffee with hazelnut flavour",
    "price": 275,
    "category": "Cold Blends",
    "image": "/images/menu/hazelnut-frape.webp",
    "veg": true
  },
  {
    "id": "add-on-vanilla-ice-cream",
    "name": "Add On – Vanilla Ice Cream",
    "description": "Creamy ice cream served chilled",
    "price": 25,
    "category": "Cold Blends",
    "image": "/images/menu/add-on-vanilla-ice-cream.webp",
    "veg": true
  },
  {
    "id": "chocolate-topping",
    "name": "Chocolate Topping",
    "description": "Rich chocolate topping for extra indulgence.",
    "price": 35,
    "category": "Cold Blends",
    "image": "/images/menu/chocolate-topping.webp",
    "veg": true
  },
  {
    "id": "vietnamese-iced-coffee",
    "name": "Vietnamese Iced Coffee",
    "description": "Strong coffee with creamy sweetness over ice",
    "price": 275,
    "category": "Cold Blends",
    "image": "/images/menu/vietnamese-iced-coffee.webp",
    "veg": true
  },
  {
    "id": "blue-berry-mojito",
    "name": "Blue Berry Mojito",
    "description": "Refreshing berry mocktail with mint and citrus.",
    "price": 195,
    "category": "Mocktails",
    "image": "/images/menu/blue-berry-mojito.webp",
    "veg": true
  },
  {
    "id": "blue-lagoon",
    "name": "Blue Lagoon",
    "description": "Refreshing blue citrus mocktail with a fizzy finish.",
    "price": 195,
    "category": "Mocktails",
    "image": "/images/menu/blue-lagoon.webp",
    "veg": true
  },
  {
    "id": "virgin-mojito",
    "name": "Virgin Mojito",
    "description": "Refreshing mint, lime and soda mocktail.",
    "price": 195,
    "category": "Mocktails",
    "image": "/images/menu/virgin-mojito.webp",
    "veg": true
  },
  {
    "id": "strawberry-mojito",
    "name": "Strawberry Mojito",
    "description": "Strawberry, mint and lime blended into a refreshing mocktail.",
    "price": 195,
    "category": "Mocktails",
    "image": "/images/menu/strawberry-mojito.webp",
    "veg": true
  },
  {
    "id": "pine-apple-mojito",
    "name": "Pine Apple Mojito",
    "description": "Pineapple, mint and lime in a refreshing mocktail.",
    "price": 195,
    "category": "Mocktails",
    "image": "/images/menu/pine-apple-mojito.webp",
    "veg": true
  },
  {
    "id": "lemon-iced-tea",
    "name": "Lemon Iced Tea",
    "description": "Chilled tea with a refreshing lemon flavour.",
    "price": 175,
    "category": "Mocktails",
    "image": "/images/menu/lemon-iced-tea.webp",
    "veg": true
  },
  {
    "id": "peach-iced-tea",
    "name": "Peach Iced Tea",
    "description": "Chilled tea with a sweet peach flavour.",
    "price": 175,
    "category": "Mocktails",
    "image": "/images/menu/peach-iced-tea.webp",
    "veg": true
  },
  {
    "id": "orange-juice",
    "name": "Orange Juice",
    "description": "Fresh orange juice with a citrusy taste.",
    "price": 135,
    "category": "Juices & Shakes",
    "image": "/images/menu/orange-juice.webp",
    "veg": true
  },
  {
    "id": "watermelon-juice",
    "name": "Watermelon Juice",
    "description": "Refreshing juice made from fresh watermelon.",
    "price": 105,
    "category": "Juices & Shakes",
    "image": "/images/menu/watermelon-juice.webp",
    "veg": true
  },
  {
    "id": "abc-juices",
    "name": "Abc Juices",
    "description": "Healthy blend of apple, beetroot and carrot.",
    "price": 170,
    "category": "Juices & Shakes",
    "image": "/images/menu/abc-juices.webp",
    "veg": true
  },
  {
    "id": "pineapple-juice",
    "name": "Pineapple Juice",
    "description": "Fresh pineapple juice with a sweet-tangy taste.",
    "price": 160,
    "category": "Juices & Shakes",
    "image": "/images/menu/pineapple-juice.webp",
    "veg": true
  },
  {
    "id": "anaar-juice",
    "name": "Anaar Juice",
    "description": "Fresh pomegranate juice, naturally sweet and tangy.",
    "price": 180,
    "category": "Juices & Shakes",
    "image": "/images/menu/anaar-juice.webp",
    "veg": true
  },
  {
    "id": "oreo-bliss-shake",
    "name": "Oreo Bliss Shake",
    "description": "Creamy milkshake blended with Oreo cookies.",
    "price": 220,
    "category": "Juices & Shakes",
    "image": "/images/menu/oreo-bliss-shake.webp",
    "veg": true
  },
  {
    "id": "classic-vanilla-shake",
    "name": "Classic Vanilla Shake",
    "description": "Classic creamy vanilla milkshake.",
    "price": 190,
    "category": "Juices & Shakes",
    "image": "/images/menu/classic-vanilla-shake.webp",
    "veg": true
  },
  {
    "id": "strawberry-delight-shake",
    "name": "Strawberry Delight Shake",
    "description": "Sweet strawberry-flavoured creamy milkshake.",
    "price": 190,
    "category": "Juices & Shakes",
    "image": "/images/menu/strawberry-delight-shake.webp",
    "veg": true
  },
  {
    "id": "rich-ferrero-chocolate-shake",
    "name": "Rich Ferrero Chocolate Shake",
    "description": "Rich chocolate shake with a nutty flavour.",
    "price": 245,
    "category": "Juices & Shakes",
    "image": "/images/menu/rich-ferrero-chocolate-shake.webp",
    "veg": true
  },
  {
    "id": "kitkat-milk-shake",
    "name": "Kitkat Milk Shake",
    "description": "Chocolate milkshake blended with KitKat.",
    "price": 245,
    "category": "Juices & Shakes",
    "image": "/images/menu/kitkat-milk-shake.webp",
    "veg": true
  },
  {
    "id": "butterscotch-shake",
    "name": "Butterscotch Shake",
    "description": "Creamy butterscotch-flavoured milkshake.",
    "price": 190,
    "category": "Juices & Shakes",
    "image": "/images/menu/butterscotch-shake.webp",
    "veg": true
  },
  {
    "id": "paneer-paratha",
    "name": "Paneer Paratha",
    "description": "Paratha stuffed with seasoned paneer.",
    "price": 170,
    "category": "All Day Breakfast",
    "image": "/images/menu/paneer-paratha.webp",
    "veg": true
  },
  {
    "id": "classic-chai",
    "name": "Classic Chai",
    "description": "Traditional Indian tea brewed with milk and spices",
    "price": 45,
    "category": "All Day Breakfast",
    "image": "/images/menu/classic-chai.webp",
    "veg": true
  },
  {
    "id": "amritsari-kulcha",
    "name": "Amritsari Kulcha",
    "description": "Soft Indian bread with a lightly crisp finish.",
    "price": 150,
    "category": "All Day Breakfast",
    "image": "/images/menu/amritsari-kulcha.webp",
    "veg": true
  },
  {
    "id": "special-aloo-paratha",
    "name": "Special Aloo Paratha",
    "description": "Paratha stuffed with spiced potatoes",
    "price": 95,
    "category": "All Day Breakfast",
    "image": "/images/menu/special-aloo-paratha.webp",
    "veg": true
  },
  {
    "id": "murthal-aloo-pyaaj-paratha",
    "name": "Murthal Aloo Pyaaj Paratha",
    "description": "Paratha stuffed with potato and onion.",
    "price": 105,
    "category": "All Day Breakfast",
    "image": "/images/menu/murthal-aloo-pyaaj-paratha.webp",
    "veg": true
  },
  {
    "id": "bun-maska",
    "name": "Bun Maska",
    "description": "Soft bun served with butter.",
    "price": 45,
    "category": "All Day Breakfast",
    "image": "/images/menu/bun-maska.webp",
    "veg": true
  },
  {
    "id": "veg-cheese-maggie",
    "name": "Veg Cheese Maggie",
    "description": "Noodles cooked with vegetables and cheese.",
    "price": 90,
    "category": "All Day Breakfast",
    "image": "/images/menu/veg-cheese-maggie.webp",
    "veg": true
  },
  {
    "id": "masala-maggie",
    "name": "Masala Maggie",
    "description": "Noodles tossed with flavourful Indian spices.",
    "price": 80,
    "category": "All Day Breakfast",
    "image": "/images/menu/masala-maggie.webp",
    "veg": true
  },
  {
    "id": "poori-bhaji",
    "name": "Poori Bhaji",
    "description": "Puffed pooris served with spiced potato bhaji.",
    "price": 120,
    "category": "All Day Breakfast",
    "image": "/images/menu/poori-bhaji.webp",
    "veg": true
  },
  {
    "id": "aloo-methi-paratha",
    "name": "Aloo Methi Paratha",
    "description": "Paratha stuffed with potato and fenugreek.",
    "price": 150,
    "category": "All Day Breakfast",
    "image": "/images/menu/aloo-methi-paratha.webp",
    "veg": true
  },
  {
    "id": "italian-paratha",
    "name": "Italian Paratha",
    "description": "Flavourful paratha with Italian-inspired seasoning.",
    "price": 220,
    "category": "All Day Breakfast",
    "image": "/images/menu/italian-paratha.webp",
    "veg": true
  },
  {
    "id": "hara-bhara-cheese-paratha",
    "name": "Hara Bhara Cheese Paratha",
    "description": "Stuffed paratha with greens and cheese.",
    "price": 220,
    "category": "All Day Breakfast",
    "image": "/images/menu/hara-bhara-cheese-paratha.webp",
    "veg": true
  },
  {
    "id": "palak-cheese-garlic-paratha",
    "name": "Palak Cheese Garlic Paratha",
    "description": "Paratha stuffed with spinach, cheese and garlic.",
    "price": 220,
    "category": "All Day Breakfast",
    "image": "/images/menu/palak-cheese-garlic-paratha.webp",
    "veg": true
  },
  {
    "id": "paneer-tikka-paratha",
    "name": "Paneer Tikka Paratha",
    "description": "Paratha stuffed with spiced paneer tikka.",
    "price": 195,
    "category": "All Day Breakfast",
    "image": "/images/menu/paneer-tikka-paratha.webp",
    "veg": true
  },
  {
    "id": "garden-veggie-burger",
    "name": "Garden Veggie Burger",
    "description": "Double Cheese, Tomato, Onion & Seasonal Veggies",
    "price": 165,
    "category": "Italian Affair",
    "image": "/images/menu/garden-veggie-burger.webp",
    "veg": true
  },
  {
    "id": "paneer-burger",
    "name": "Paneer Burger",
    "description": "Paneer & Herbs",
    "price": 189,
    "category": "Italian Affair",
    "image": "/images/menu/paneer-burger.webp",
    "veg": true
  },
  {
    "id": "a-chota-backet",
    "name": "A Chota Backet",
    "description": "A tasty bite-sized snack.",
    "price": 145,
    "category": "Italian Affair",
    "image": "/images/menu/a-chota-backet.webp",
    "veg": true
  },
  {
    "id": "add-on-classic-fries",
    "name": "Add On Classic Fries",
    "description": "",
    "price": 89,
    "category": "Italian Affair",
    "image": "/images/menu/add-on-classic-fries.webp",
    "veg": true
  },
  {
    "id": "spinach-corn-cheese-sandwich",
    "name": "Spinach Corn Cheese Sandwich",
    "description": "Grilled sandwich with spinach, corn and cheese.",
    "price": 189,
    "category": "Italian Affair",
    "image": "/images/menu/spinach-corn-cheese-sandwich.webp",
    "veg": true
  },
  {
    "id": "paneer-tikka-sandwich",
    "name": "Paneer Tikka Sandwich",
    "description": "Sandwich filled with spicy paneer tikka.",
    "price": 219,
    "category": "Italian Affair",
    "image": "/images/menu/paneer-tikka-sandwich.webp",
    "veg": true
  },
  {
    "id": "veg-cheese-grilled-sandwich",
    "name": "Veg & Cheese Grilled Sandwich",
    "description": "Grilled sandwich with vegetables and melted cheese.",
    "price": 185,
    "category": "Italian Affair",
    "image": "/images/menu/veg-cheese-grilled-sandwich.webp",
    "veg": true
  },
  {
    "id": "classic-red-sauce-pasta",
    "name": "Classic Red Sauce Pasta",
    "description": "Pasta tossed in a tangy tomato-based sauce.",
    "price": 210,
    "category": "Italian Affair",
    "image": "/images/menu/classic-red-sauce-pasta.webp",
    "veg": true
  },
  {
    "id": "creamy-white-sauce-pasta",
    "name": "Creamy White Sauce Pasta",
    "description": "Pasta tossed in a rich, creamy white sauce.",
    "price": 229,
    "category": "Italian Affair",
    "image": "/images/menu/creamy-white-sauce-pasta.webp",
    "veg": true
  },
  {
    "id": "pink-sauce-pasta",
    "name": "Pink Sauce Pasta",
    "description": "Pasta tossed in a creamy tomato sauce.",
    "price": 259,
    "category": "Italian Affair",
    "image": "/images/menu/pink-sauce-pasta.webp",
    "veg": true
  },
  {
    "id": "american-farm-fresh-pizza-medium",
    "name": "American Farm Fresh Pizza · Medium",
    "description": "Pizza topped with fresh vegetables and melted cheese.",
    "price": 215,
    "category": "Pizza",
    "image": "/images/menu/american-farm-fresh-pizza.webp",
    "veg": true
  },
  {
    "id": "american-farm-fresh-pizza-large",
    "name": "American Farm Fresh Pizza · Large",
    "description": "Pizza topped with fresh vegetables and melted cheese.",
    "price": 410,
    "category": "Pizza",
    "image": "/images/menu/american-farm-fresh-pizza.webp",
    "veg": true
  },
  {
    "id": "paneer-tikka-pizza-medium",
    "name": "Paneer Tikka Pizza · Medium",
    "description": "Pizza topped with spiced paneer tikka.",
    "price": 225,
    "category": "Pizza",
    "image": "/images/menu/paneer-tikka-pizza.webp",
    "veg": true
  },
  {
    "id": "paneer-tikka-pizza-large",
    "name": "Paneer Tikka Pizza · Large",
    "description": "Pizza topped with spiced paneer tikka.",
    "price": 310,
    "category": "Pizza",
    "image": "/images/menu/paneer-tikka-pizza.webp",
    "veg": true
  },
  {
    "id": "margherita-pizza-medium",
    "name": "Margherita Pizza · Medium",
    "description": "Classic pizza topped with tomato sauce and cheese.",
    "price": 195,
    "category": "Pizza",
    "image": "/images/menu/margherita-pizza.webp",
    "veg": true
  },
  {
    "id": "margherita-pizza-large",
    "name": "Margherita Pizza · Large",
    "description": "Classic pizza topped with tomato sauce and cheese.",
    "price": 385,
    "category": "Pizza",
    "image": "/images/menu/margherita-pizza.webp",
    "veg": true
  },
  {
    "id": "sweet-corn-pizza-medium",
    "name": "Sweet Corn Pizza · Medium",
    "description": "Pizza topped with sweet corn and melted cheese.",
    "price": 195,
    "category": "Pizza",
    "image": "/images/menu/sweet-corn-pizza.webp",
    "veg": true
  },
  {
    "id": "sweet-corn-pizza-large",
    "name": "Sweet Corn Pizza · Large",
    "description": "Pizza topped with sweet corn and melted cheese.",
    "price": 385,
    "category": "Pizza",
    "image": "/images/menu/sweet-corn-pizza.webp",
    "veg": true
  },
  {
    "id": "classic-garlic-bread",
    "name": "Classic Garlic Bread",
    "description": "Toasted bread topped with garlic and herbs.",
    "price": 145,
    "category": "Quick Bites",
    "image": "/images/menu/classic-garlic-bread.webp",
    "veg": true
  },
  {
    "id": "paneer-garlic-bread",
    "name": "Paneer Garlic Bread",
    "description": "Garlic bread topped with paneer and cheese.",
    "price": 185,
    "category": "Quick Bites",
    "image": "/images/menu/paneer-garlic-bread.webp",
    "veg": true
  },
  {
    "id": "cheese-mozzarella-nachos",
    "name": "Cheese Mozzarella Nachos",
    "description": "Crispy nachos topped with melted cheese.",
    "price": 120,
    "category": "Quick Bites",
    "image": "/images/menu/cheese-mozzarella-nachos.webp",
    "veg": true
  },
  {
    "id": "classic-fries",
    "name": "Classic Fries",
    "description": "Crispy golden potato fries.",
    "price": 120,
    "category": "Quick Bites",
    "image": "/images/menu/classic-fries.webp",
    "veg": true
  },
  {
    "id": "peri-peri-fries",
    "name": "Peri Peri Fries",
    "description": "Crispy fries tossed in peri peri seasoning.",
    "price": 139,
    "category": "Quick Bites",
    "image": "/images/menu/peri-peri-fries.webp",
    "veg": true
  },
  {
    "id": "cheese-overloaded-fries",
    "name": "Cheese Overloaded Fries",
    "description": "Golden fries loaded with melted cheese.",
    "price": 159,
    "category": "Quick Bites",
    "image": "/images/menu/cheese-overloaded-fries.webp",
    "veg": true
  },
  {
    "id": "chocolate-croissant",
    "name": "Chocolate Croissant",
    "description": "Flaky, buttery pastry filled with rich chocolate",
    "price": 169,
    "category": "Quick Bites",
    "image": "/images/menu/chocolate-croissant.webp",
    "veg": true
  },
  {
    "id": "cheese-tomato-croissant",
    "name": "Cheese Tomato Croissant",
    "description": "Flaky croissant filled with melted cheese and juicy tomatoes",
    "price": 175,
    "category": "Quick Bites",
    "image": "/images/menu/cheese-tomato-croissant.webp",
    "veg": true
  },
  {
    "id": "tommato-soup",
    "name": "Tommato Soup",
    "description": "Warm tomato soup with a rich, tangy flavour.",
    "price": 110,
    "category": "Chinese Empire",
    "image": "/images/menu/tommato-soup.webp",
    "veg": true
  },
  {
    "id": "hot-corn-soup",
    "name": "Hot & Corn Soup",
    "description": "Warm, flavourful soup with corn and spices.",
    "price": 119,
    "category": "Chinese Empire",
    "image": "/images/menu/hot-corn-soup.webp",
    "veg": true
  },
  {
    "id": "sweet-corn-soup",
    "name": "Sweet Corn Soup",
    "description": "Comforting soup with sweet corn.",
    "price": 119,
    "category": "Chinese Empire",
    "image": "/images/menu/sweet-corn-soup.webp",
    "veg": true
  },
  {
    "id": "manchow-soup",
    "name": "Manchow Soup",
    "description": "Indo-Chinese soup with vegetables and bold spices.",
    "price": 129,
    "category": "Chinese Empire",
    "image": "/images/menu/manchow-soup.webp",
    "veg": true
  },
  {
    "id": "veg-noodles",
    "name": "Veg Noodles",
    "description": "Noodles tossed with vegetables and Chinese seasonings.",
    "price": 189,
    "category": "Chinese Empire",
    "image": "/images/menu/veg-noodles.webp",
    "veg": true
  },
  {
    "id": "hakka-noodle",
    "name": "Hakka Noodle",
    "description": "Stir-fried noodles with vegetables and sauces.",
    "price": 229,
    "category": "Chinese Empire",
    "image": "/images/menu/hakka-noodle.webp",
    "veg": true
  },
  {
    "id": "shezwan-noodle",
    "name": "Shezwan Noodle",
    "description": "Noodles tossed in spicy Schezwan sauce.",
    "price": 239,
    "category": "Chinese Empire",
    "image": "/images/menu/shezwan-noodle.webp",
    "veg": true
  },
  {
    "id": "chilli-potato-classic",
    "name": "Chilli Potato · Classic",
    "description": "Crispy potatoes tossed in a spicy sauce, with optional honey.",
    "price": 250,
    "category": "Chinese Empire",
    "image": "/images/menu/chilli-potato-add-on-honey.webp",
    "veg": true
  },
  {
    "id": "chilli-potato-with-honey",
    "name": "Chilli Potato · With Honey",
    "description": "Crispy potatoes tossed in a spicy sauce, with optional honey.",
    "price": 270,
    "category": "Chinese Empire",
    "image": "/images/menu/chilli-potato-add-on-honey.webp",
    "veg": true
  },
  {
    "id": "veg-spring-roll",
    "name": "Veg Spring Roll",
    "description": "Crispy rolls filled with seasoned vegetables.",
    "price": 175,
    "category": "Chinese Empire",
    "image": "/images/menu/veg-spring-roll.webp",
    "veg": true
  },
  {
    "id": "crispy-corn",
    "name": "Crispy Corn",
    "description": "Crunchy corn tossed with spices.",
    "price": 279,
    "category": "Chinese Empire",
    "image": "/images/menu/crispy-corn.webp",
    "veg": true
  },
  {
    "id": "chilli-paneer-dry",
    "name": "Chilli Paneer · Dry",
    "description": "Paneer tossed in a spicy Indo-Chinese sauce.",
    "price": 259,
    "category": "Chinese Empire",
    "image": "/images/menu/chilli-paneer-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "chilli-paneer-gravy",
    "name": "Chilli Paneer · Gravy",
    "description": "Paneer tossed in a spicy Indo-Chinese sauce.",
    "price": 279,
    "category": "Chinese Empire",
    "image": "/images/menu/chilli-paneer-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "paneer-65",
    "name": "Paneer 65",
    "description": "Crispy paneer bites tossed with South Indian spices.",
    "price": 299,
    "category": "Chinese Empire",
    "image": "/images/menu/paneer-65.webp",
    "veg": true
  },
  {
    "id": "mushroom-chili-dry",
    "name": "Mushroom Chili · Dry",
    "description": "Mushrooms tossed with spicy Indo-Chinese flavours.",
    "price": 280,
    "category": "Chinese Empire",
    "image": "/images/menu/mushroom-chili-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "mushroom-chili-gravy",
    "name": "Mushroom Chili · Gravy",
    "description": "Mushrooms tossed with spicy Indo-Chinese flavours.",
    "price": 299,
    "category": "Chinese Empire",
    "image": "/images/menu/mushroom-chili-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "munchurian-dry",
    "name": "Munchurian · Dry",
    "description": "Vegetable dumplings tossed in a savoury Chinese sauce.",
    "price": 229,
    "category": "Chinese Empire",
    "image": "/images/menu/munchurian-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "munchurian-gravy",
    "name": "Munchurian · Gravy",
    "description": "Vegetable dumplings tossed in a savoury Chinese sauce.",
    "price": 249,
    "category": "Chinese Empire",
    "image": "/images/menu/munchurian-dry-gravy.webp",
    "veg": true
  },
  {
    "id": "chinese-fried-rice",
    "name": "Chinese Fried Rice",
    "description": "Rice tossed in classic Chinese flavours",
    "price": 225,
    "category": "Chinese Empire",
    "image": "/images/menu/chinese-fried-rice.webp",
    "veg": true
  },
  {
    "id": "malai-chaap",
    "name": "Malai Chaap",
    "description": "Creamy, marinated soya chaap cooked with aromatic spices.",
    "price": 195,
    "category": "Indian Appetizers",
    "image": "/images/menu/malai-chaap.webp",
    "veg": true
  },
  {
    "id": "afgani-chaap",
    "name": "Afgani Chaap",
    "description": "Soya chaap marinated in rich Afghani-style spices.",
    "price": 245,
    "category": "Indian Appetizers",
    "image": "/images/menu/afgani-chaap.webp",
    "veg": true
  },
  {
    "id": "amritsari-chaap",
    "name": "Amritsari Chaap",
    "description": "Spiced soya chaap with Amritsari flavours.",
    "price": 255,
    "category": "Indian Appetizers",
    "image": "/images/menu/amritsari-chaap.webp",
    "veg": true
  },
  {
    "id": "hara-bhara-kabab",
    "name": "Hara Bhara Kabab",
    "description": "Savoury kebab seasoned with herbs and spices.",
    "price": 230,
    "category": "Indian Appetizers",
    "image": "/images/menu/hara-bhara-kabab.webp",
    "veg": true
  },
  {
    "id": "dahi-k-kabab",
    "name": "Dahi K Kabab",
    "description": "Soft, creamy kebabs made with hung curd and spices.",
    "price": 220,
    "category": "Indian Appetizers",
    "image": "/images/menu/dahi-k-kabab.webp",
    "veg": true
  },
  {
    "id": "alloo-tikki",
    "name": "Alloo Tikki",
    "description": "Crispy potato patty seasoned with Indian spices.",
    "price": 180,
    "category": "Indian Appetizers",
    "image": "/images/menu/alloo-tikki.webp",
    "veg": true
  },
  {
    "id": "classic-paneer-tikka",
    "name": "Classic Paneer Tikka",
    "description": "Marinated paneer grilled with aromatic spices.",
    "price": 245,
    "category": "Indian Appetizers",
    "image": "/images/menu/classic-paneer-tikka.webp",
    "veg": true
  },
  {
    "id": "malai-paneer-tikka",
    "name": "Malai Paneer Tikka",
    "description": "Paneer tikka marinated in a creamy blend.",
    "price": 245,
    "category": "Indian Appetizers",
    "image": "/images/menu/malai-paneer-tikka.webp",
    "veg": true
  },
  {
    "id": "achari-paneer-tikka",
    "name": "Achari Paneer Tikka",
    "description": "Paneer tikka with tangy pickle spices.",
    "price": 255,
    "category": "Indian Appetizers",
    "image": "/images/menu/achari-paneer-tikka.webp",
    "veg": true
  },
  {
    "id": "lehsuni-paneer-tikka",
    "name": "Lehsuni Paneer Tikka",
    "description": "Grilled paneer tikka with a bold garlic flavour.",
    "price": 285,
    "category": "Indian Appetizers",
    "image": "/images/menu/lehsuni-paneer-tikka.webp",
    "veg": true
  },
  {
    "id": "kali-mirch-paneer-tikka",
    "name": "Kali Mirch Paneer Tikka",
    "description": "Paneer tikka seasoned with black pepper.",
    "price": 245,
    "category": "Indian Appetizers",
    "image": "/images/menu/kali-mirch-paneer-tikka.webp",
    "veg": true
  },
  {
    "id": "tandoori-mushroom-tikka",
    "name": "Tandoori Mushroom Tikka",
    "description": "Mushrooms marinated in spices and grilled.",
    "price": 255,
    "category": "Indian Appetizers",
    "image": "/images/menu/tandoori-mushroom-tikka.webp",
    "veg": true
  },
  {
    "id": "paneer-butter-masala",
    "name": "Paneer Butter Masala",
    "description": "Paneer cubes in a rich, creamy tomato gravy.",
    "price": 245,
    "category": "Indian Main Course",
    "image": "/images/menu/paneer-butter-masala.webp",
    "veg": true
  },
  {
    "id": "kadhai-paneer",
    "name": "Kadhai Paneer",
    "description": "Paneer cooked with peppers in a spiced tomato gravy.",
    "price": 255,
    "category": "Indian Main Course",
    "image": "/images/menu/kadhai-paneer.webp",
    "veg": true
  },
  {
    "id": "paneer-handi",
    "name": "Paneer Handi",
    "description": "Paneer simmered in a rich, aromatic gravy.",
    "price": 255,
    "category": "Indian Main Course",
    "image": "/images/menu/paneer-handi.webp",
    "veg": true
  },
  {
    "id": "palak-paneer",
    "name": "Palak Paneer",
    "description": "Paneer cubes cooked in smooth spinach gravy.",
    "price": 245,
    "category": "Indian Main Course",
    "image": "/images/menu/palak-paneer.webp",
    "veg": true
  },
  {
    "id": "paneer-methi-matar-malai",
    "name": "Paneer Methi Matar Malai",
    "description": "Creamy curry with fenugreek, peas and paneer.",
    "price": 250,
    "category": "Indian Main Course",
    "image": "/images/menu/paneer-methi-matar-malai.webp",
    "veg": true
  },
  {
    "id": "paneer-kofta",
    "name": "Paneer Kofta",
    "description": "Paneer dumplings served in a rich curry.",
    "price": 255,
    "category": "Indian Main Course",
    "image": "/images/menu/paneer-kofta.webp",
    "veg": true
  },
  {
    "id": "mushroom-masala",
    "name": "Mushroom Masala",
    "description": "Mushrooms cooked in spiced onion-tomato gravy.",
    "price": 190,
    "category": "Indian Main Course",
    "image": "/images/menu/mushroom-masala.webp",
    "veg": true
  },
  {
    "id": "rajma-masala",
    "name": "Rajma Masala",
    "description": "Kidney beans simmered in a rich Indian gravy.",
    "price": 200,
    "category": "Indian Main Course",
    "image": "/images/menu/rajma-masala.webp",
    "veg": true
  },
  {
    "id": "pindi-chole",
    "name": "Pindi Chole",
    "description": "Chickpeas cooked with robust North Indian spices.",
    "price": 190,
    "category": "Indian Main Course",
    "image": "/images/menu/pindi-chole.webp",
    "veg": true
  },
  {
    "id": "veg-korma",
    "name": "Veg Korma",
    "description": "Mixed vegetables in a creamy, mildly spiced gravy.",
    "price": 220,
    "category": "Indian Main Course",
    "image": "/images/menu/veg-korma.webp",
    "veg": true
  },
  {
    "id": "veg-kadhai",
    "name": "Veg Kadhai",
    "description": "Mixed vegetables cooked with aromatic kadai spices",
    "price": 220,
    "category": "Indian Main Course",
    "image": "/images/menu/veg-kadhai.webp",
    "veg": true
  },
  {
    "id": "veg-jalfrezi",
    "name": "Veg Jalfrezi",
    "description": "Mixed vegetables tossed in a tangy, spiced gravy.",
    "price": 220,
    "category": "Indian Main Course",
    "image": "/images/menu/veg-jalfrezi.webp",
    "veg": true
  },
  {
    "id": "mix-veg",
    "name": "Mix Veg",
    "description": "Seasonal vegetables cooked in a flavourful curry.",
    "price": 220,
    "category": "Indian Main Course",
    "image": "/images/menu/mix-veg.webp",
    "veg": true
  },
  {
    "id": "jeera-aloo",
    "name": "Jeera Aloo",
    "description": "Potatoes tossed with cumin and Indian spices.",
    "price": 150,
    "category": "Indian Main Course",
    "image": "/images/menu/jeera-aloo.webp",
    "veg": true
  },
  {
    "id": "bhindi-masala",
    "name": "Bhindi Masala",
    "description": "Okra cooked with onions and Indian spices.",
    "price": 220,
    "category": "Indian Main Course",
    "image": "/images/menu/bhindi-masala.webp",
    "veg": true
  },
  {
    "id": "dal-makhini",
    "name": "Dal Makhini",
    "description": "Slow-cooked lentils in a creamy, buttery gravy.",
    "price": 200,
    "category": "Indian Main Course",
    "image": "/images/menu/dal-makhini.webp",
    "veg": true
  },
  {
    "id": "dal-fry",
    "name": "Dal Fry",
    "description": "Yellow lentils tempered with aromatic spices.",
    "price": 170,
    "category": "Indian Main Course",
    "image": "/images/menu/dal-fry.webp",
    "veg": true
  },
  {
    "id": "dal-tadka",
    "name": "Dal Tadka",
    "description": "Lentils finished with a fragrant spice tempering.",
    "price": 180,
    "category": "Indian Main Course",
    "image": "/images/menu/dal-tadka.webp",
    "veg": true
  },
  {
    "id": "tandoor-roti",
    "name": "Tandoor Roti",
    "description": "Traditional Indian flatbread cooked in a tandoor.",
    "price": 15,
    "category": "Indian Breads",
    "image": "/images/menu/tandoor-roti.webp",
    "veg": true
  },
  {
    "id": "butter-roti",
    "name": "Butter Roti",
    "description": "Soft Indian flatbread brushed with butter.",
    "price": 25,
    "category": "Indian Breads",
    "image": "/images/menu/butter-roti.webp",
    "veg": true
  },
  {
    "id": "plain-naan",
    "name": "Plain Naan",
    "description": "Soft, leavened Indian bread baked in a tandoor.",
    "price": 45,
    "category": "Indian Breads",
    "image": "/images/menu/plain-naan.webp",
    "veg": true
  },
  {
    "id": "butter-naan",
    "name": "Butter Naan",
    "description": "Soft tandoori naan topped with butter.",
    "price": 55,
    "category": "Indian Breads",
    "image": "/images/menu/butter-naan.webp",
    "veg": true
  },
  {
    "id": "garlic-naan",
    "name": "Garlic Naan",
    "description": "Tandoori naan flavoured with garlic.",
    "price": 65,
    "category": "Indian Breads",
    "image": "/images/menu/garlic-naan.webp",
    "veg": true
  },
  {
    "id": "folding-naan",
    "name": "Folding Naan",
    "description": "Soft, layered naan with a tender texture.",
    "price": 85,
    "category": "Indian Breads",
    "image": "/images/menu/folding-naan.webp",
    "veg": true
  },
  {
    "id": "lachha-paratha",
    "name": "Lachha Paratha",
    "description": "Layered Indian flatbread cooked until golden.",
    "price": 45,
    "category": "Indian Breads",
    "image": "/images/menu/lachha-paratha.webp",
    "veg": true
  },
  {
    "id": "plain-rice",
    "name": "Plain Rice",
    "description": "Steamed rice served as a classic accompaniment.",
    "price": 70,
    "category": "Rice & Biryanis",
    "image": "/images/menu/plain-rice.webp",
    "veg": true
  },
  {
    "id": "missi-roti",
    "name": "Missi Roti",
    "description": "Traditional flatbread made with gram flour and spices.",
    "price": 55,
    "category": "Indian Breads",
    "image": "/images/menu/missi-roti.webp",
    "veg": true
  },
  {
    "id": "jeera-rice",
    "name": "Jeera Rice",
    "description": "Rice cooked with cumin for a fragrant flavour.",
    "price": 100,
    "category": "Rice & Biryanis",
    "image": "/images/menu/jeera-rice.webp",
    "veg": true
  },
  {
    "id": "veg-pulao",
    "name": "Veg Pulao",
    "description": "Aromatic rice cooked with vegetables and spices.",
    "price": 130,
    "category": "Rice & Biryanis",
    "image": "/images/menu/veg-pulao.webp",
    "veg": true
  },
  {
    "id": "kashmeri-pulao",
    "name": "Kashmeri Pulao",
    "description": "Fragrant rice prepared with mild spices and rich flavours.",
    "price": 150,
    "category": "Rice & Biryanis",
    "image": "/images/menu/kashmeri-pulao.webp",
    "veg": true
  },
  {
    "id": "dal-khichadi",
    "name": "Dal Khichadi",
    "description": "Comforting rice and lentil dish with Indian spices.",
    "price": 130,
    "category": "Rice & Biryanis",
    "image": "/images/menu/dal-khichadi.webp",
    "veg": true
  },
  {
    "id": "palak-khichadi",
    "name": "Palak Khichadi",
    "description": "Rice and lentils cooked with flavourful spinach.",
    "price": 150,
    "category": "Rice & Biryanis",
    "image": "/images/menu/palak-khichadi.webp",
    "veg": true
  },
  {
    "id": "veg-briyani",
    "name": "Veg Briyani",
    "description": "Aromatic rice layered with vegetables and spices.",
    "price": 250,
    "category": "Rice & Biryanis",
    "image": "/images/menu/veg-briyani.webp",
    "veg": true
  },
  {
    "id": "roasted-papad",
    "name": "Roasted Papad",
    "description": "Crispy roasted papad served as a light accompaniment.",
    "price": 20,
    "category": "Rice & Biryanis",
    "image": "/images/menu/roasted-papad.webp",
    "veg": true
  },
  {
    "id": "plaine-raita",
    "name": "Plaine Raita",
    "description": "Cooling yoghurt accompaniment seasoned with spices.",
    "price": 45,
    "category": "Rice & Biryanis",
    "image": "/images/menu/plaine-raita.webp",
    "veg": true
  },
  {
    "id": "boondi-raita",
    "name": "Boondi Raita",
    "description": "Cooling yoghurt mixed with crispy boondi.",
    "price": 55,
    "category": "Rice & Biryanis",
    "image": "/images/menu/boondi-raita.webp",
    "veg": true
  },
  {
    "id": "pindi-chole-rice",
    "name": "Pindi Chole Rice",
    "description": "Jeera Rice Served with Laccha Pyaj",
    "price": 210,
    "category": "Rouché Combo",
    "image": "/images/menu/pindi-chole-rice.webp",
    "veg": true
  },
  {
    "id": "dal-makhani-rice",
    "name": "Dal Makhani Rice",
    "description": "Creamy Gravy with Jeera Rice, Seasonal Salad",
    "price": 210,
    "category": "Rouché Combo",
    "image": "/images/menu/dal-makhani-rice.webp",
    "veg": true
  },
  {
    "id": "rajma-chawal-rice",
    "name": "Rajma Chawal Rice",
    "description": "Spicy Gravy, Plain Rice, Seasonal Salad",
    "price": 210,
    "category": "Rouché Combo",
    "image": "/images/menu/rajma-chawal-rice.webp",
    "veg": true
  },
  {
    "id": "cafe-special-chole-bhature",
    "name": "Café Special Chole Bhature",
    "description": "Spiced chickpeas served with fluffy fried bhature.",
    "price": 125,
    "category": "Rouché Combo",
    "image": "/images/menu/cafe-special-chole-bhature.webp",
    "veg": true
  },
  {
    "id": "thali",
    "name": "Thali",
    "description": "Kadhai Paneer, Dal Tadka, Plain Rice, Raita, 2 Roti",
    "price": 195,
    "category": "Rouché Combo",
    "image": "/images/menu/thali.webp",
    "veg": true
  },
  {
    "id": "royal-thali",
    "name": "Royal Thali",
    "description": "Dry Mix Veg, Kadhai Paneer, Dal Tadka, Rice, Papad, Butter Naan, Lachha Paratha, Pickle, Gulab Jamun, Salad",
    "price": 295,
    "category": "Rouché Combo",
    "image": "/images/menu/royal-thali.webp",
    "veg": true
  },
  {
    "id": "sizzler-brownie",
    "name": "Sizzler Brownie",
    "description": "Rich chocolate brownie served as a sweet treat.",
    "price": 225,
    "category": "Dessert",
    "image": "/images/menu/sizzler-brownie.webp",
    "veg": true
  },
  {
    "id": "hazelnut-brownie",
    "name": "Hazelnut Brownie",
    "description": "Chocolate brownie with a rich hazelnut flavour.",
    "price": 185,
    "category": "Dessert",
    "image": "/images/menu/hazelnut-brownie.webp",
    "veg": true
  },
  {
    "id": "gulab-jamun",
    "name": "Gulab Jamun",
    "description": "Soft milk dumplings soaked in sugar syrup.",
    "price": 35,
    "category": "Dessert",
    "image": "/images/menu/gulab-jamun.webp",
    "veg": true
  },
  {
    "id": "butter-scotch-ice-cream",
    "name": "Butter Scotch Ice Cream",
    "description": "Creamy butterscotch ice cream served chilled.",
    "price": 65,
    "category": "Dessert",
    "image": "/images/menu/butter-scotch-ice-cream.webp",
    "veg": true
  },
  {
    "id": "vanilla-ice-cream",
    "name": "Vanilla Ice Cream",
    "description": "Classic creamy vanilla ice cream.",
    "price": 65,
    "category": "Dessert",
    "image": "/images/menu/vanilla-ice-cream.webp",
    "veg": true
  }
];
