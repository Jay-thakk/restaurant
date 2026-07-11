// Menu data for The Allen Restaurant
export const menuCategories = [
  { id: 'starters', label: 'Starters', icon: 'Flame' },
  { id: 'punjabi', label: 'Punjabi', icon: 'ChefHat' },
  { id: 'chinese', label: 'Chinese', icon: 'Soup' },
  { id: 'south-indian', label: 'South Indian', icon: 'Leaf' },
  { id: 'pizza', label: 'Pizza', icon: 'Pizza' },
  { id: 'desserts', label: 'Desserts', icon: 'IceCreamCone' },
  { id: 'beverages', label: 'Beverages', icon: 'Coffee' },
];

export const menuItems = [
  // Starters
  { id: 1, name: 'Truffle Mushroom Bruschetta', description: 'Wild mushrooms sautéed with truffle oil on artisan sourdough', price: 349, category: 'starters', isVeg: true, prepTime: '12 min', image: '/images/dishes/bruschetta.jpg', featured: true },
  { id: 2, name: 'Paneer Tikka Royale', description: 'Cottage cheese marinated in saffron yoghurt, chargrilled to perfection', price: 399, category: 'starters', isVeg: true, prepTime: '15 min', image: '/images/dishes/paneer-tikka.jpg', featured: true },
  { id: 3, name: 'Chicken Seekh Kebab', description: 'Minced chicken spiced with aromatic herbs, cooked in tandoor', price: 449, category: 'starters', isVeg: false, prepTime: '18 min', image: '/images/dishes/seekh-kebab.jpg' },
  { id: 4, name: 'Crispy Corn Pepper Salt', description: 'Golden fried corn tossed with crushed pepper and sea salt', price: 279, category: 'starters', isVeg: true, prepTime: '10 min', image: '/images/dishes/crispy-corn.jpg' },
  { id: 5, name: 'Mutton Galouti Kebab', description: 'Melt-in-mouth Lucknowi kebabs with over 150 spices', price: 549, category: 'starters', isVeg: false, prepTime: '20 min', image: '/images/dishes/galouti.jpg', featured: true },

  // Punjabi
  { id: 6, name: 'Dal Makhani', description: 'Slow-cooked black lentils simmered overnight with butter & cream', price: 329, category: 'punjabi', isVeg: true, prepTime: '25 min', image: '/images/dishes/dal-makhani.jpg', featured: true },
  { id: 7, name: 'Butter Chicken', description: 'Tandoori chicken in rich tomato-cashew gravy with a hint of fenugreek', price: 449, category: 'punjabi', isVeg: false, prepTime: '22 min', image: '/images/dishes/butter-chicken.jpg', featured: true },
  { id: 8, name: 'Paneer Butter Masala', description: 'Cottage cheese cubes in a velvety tomato-butter sauce', price: 379, category: 'punjabi', isVeg: true, prepTime: '18 min', image: '/images/dishes/paneer-butter.jpg' },
  { id: 9, name: 'Kadhai Chicken', description: 'Aromatic chicken with capsicum in tomato-based kadhai masala', price: 429, category: 'punjabi', isVeg: false, prepTime: '20 min', image: '/images/dishes/kadhai-chicken.jpg' },
  { id: 10, name: 'Shahi Paneer', description: 'Royal paneer in rich cashew and saffron gravy', price: 399, category: 'punjabi', isVeg: true, prepTime: '18 min', image: '/images/dishes/shahi-paneer.jpg' },

  // Chinese
  { id: 11, name: 'Hakka Noodles', description: 'Stir-fried noodles with fresh vegetables and Indo-Chinese sauces', price: 299, category: 'chinese', isVeg: true, prepTime: '15 min', image: '/images/dishes/hakka-noodles.jpg' },
  { id: 12, name: 'Chilli Chicken', description: 'Crispy fried chicken tossed in spicy chilli sauce with peppers', price: 399, category: 'chinese', isVeg: false, prepTime: '18 min', image: '/images/dishes/chilli-chicken.jpg' },
  { id: 13, name: 'Manchurian Gravy', description: 'Vegetable dumplings in tangy Manchurian gravy', price: 289, category: 'chinese', isVeg: true, prepTime: '15 min', image: '/images/dishes/manchurian.jpg' },
  { id: 14, name: 'Dragon Chicken', description: 'Spicy crispy chicken with Sichuan pepper and dried chillies', price: 429, category: 'chinese', isVeg: false, prepTime: '20 min', image: '/images/dishes/dragon-chicken.jpg' },

  // South Indian
  { id: 15, name: 'Masala Dosa', description: 'Crispy rice crepe filled with spiced potato, served with chutneys & sambar', price: 199, category: 'south-indian', isVeg: true, prepTime: '12 min', image: '/images/dishes/masala-dosa.jpg' },
  { id: 16, name: 'Idli Sambar', description: 'Steamed rice cakes with aromatic lentil stew', price: 149, category: 'south-indian', isVeg: true, prepTime: '10 min', image: '/images/dishes/idli.jpg' },
  { id: 17, name: 'Uttapam', description: 'Thick rice pancake topped with onions, tomatoes and green chillies', price: 179, category: 'south-indian', isVeg: true, prepTime: '12 min', image: '/images/dishes/uttapam.jpg' },
  { id: 18, name: 'Medu Vada', description: 'Crispy lentil doughnuts served with coconut chutney', price: 159, category: 'south-indian', isVeg: true, prepTime: '10 min', image: '/images/dishes/medu-vada.jpg' },

  // Pizza
  { id: 19, name: 'Margherita Classica', description: 'San Marzano tomato sauce, fresh mozzarella, basil on wood-fired crust', price: 399, category: 'pizza', isVeg: true, prepTime: '20 min', image: '/images/dishes/margherita.jpg' },
  { id: 20, name: 'Truffle Mushroom Pizza', description: 'Wild mushrooms, truffle cream, mozzarella, fresh thyme', price: 549, category: 'pizza', isVeg: true, prepTime: '22 min', image: '/images/dishes/truffle-pizza.jpg' },
  { id: 21, name: 'BBQ Chicken Pizza', description: 'Smoky BBQ chicken, red onions, jalapeños, mozzarella blend', price: 499, category: 'pizza', isVeg: false, prepTime: '22 min', image: '/images/dishes/bbq-pizza.jpg' },

  // Desserts
  { id: 22, name: 'Gulab Jamun', description: 'Soft milk dumplings soaked in rose-cardamom sugar syrup', price: 199, category: 'desserts', isVeg: true, prepTime: '8 min', image: '/images/dishes/gulab-jamun.jpg' },
  { id: 23, name: 'Chocolate Lava Cake', description: 'Warm dark chocolate cake with a molten centre, vanilla ice cream', price: 349, category: 'desserts', isVeg: true, prepTime: '15 min', image: '/images/dishes/lava-cake.jpg', featured: true },
  { id: 24, name: 'Ras Malai', description: 'Delicate chenna discs in chilled saffron-cardamom milk', price: 229, category: 'desserts', isVeg: true, prepTime: '10 min', image: '/images/dishes/ras-malai.jpg' },

  // Beverages
  { id: 25, name: 'Masala Chai', description: 'Traditional spiced tea brewed with fresh ginger and cardamom', price: 99, category: 'beverages', isVeg: true, prepTime: '5 min', image: '/images/dishes/masala-chai.jpg' },
  { id: 26, name: 'Mango Lassi', description: 'Creamy yoghurt smoothie blended with Alphonso mango pulp', price: 179, category: 'beverages', isVeg: true, prepTime: '5 min', image: '/images/dishes/mango-lassi.jpg' },
  { id: 27, name: 'Cold Coffee', description: 'Chilled espresso blended with vanilla ice cream and chocolate', price: 199, category: 'beverages', isVeg: true, prepTime: '5 min', image: '/images/dishes/cold-coffee.jpg' },
  { id: 28, name: 'Fresh Lime Soda', description: 'Refreshing lime juice with soda, a hint of mint and black salt', price: 129, category: 'beverages', isVeg: true, prepTime: '3 min', image: '/images/dishes/lime-soda.jpg' },
];

export const signatureDishes = menuItems.filter(item => item.featured);

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Food Blogger',
    text: 'The Allen Restaurant is an absolute gem. The royal blue interiors paired with gold accents create an ambience that transports you to a luxury hotel. The Butter Chicken is the best I\'ve had in years.',
    rating: 5,
    avatar: 'PS',
  },
  {
    id: 2,
    name: 'Rajesh Mehta',
    role: 'Business Executive',
    text: 'We hosted our annual corporate dinner here and the service was impeccable. The QR ordering system made everything seamless. Highly recommend the Mutton Galouti Kebab — extraordinary.',
    rating: 5,
    avatar: 'RM',
  },
  {
    id: 3,
    name: 'Anjali Verma',
    role: 'Interior Designer',
    text: 'As a designer, I appreciate the thought behind every detail — the marble floors, the arch work, the lighting. And the food? The Chocolate Lava Cake alone is worth the visit.',
    rating: 5,
    avatar: 'AV',
  },
  {
    id: 4,
    name: 'Dr. Karan Singh',
    role: 'Family Diner',
    text: 'A truly family-friendly fine dining experience. My kids loved the pizza and the ambience kept them engaged. We\'ve made this our go-to weekend spot. The staff is warm and attentive.',
    rating: 5,
    avatar: 'KS',
  },
  {
    id: 5,
    name: 'Sneha Patel',
    role: 'Wedding Planner',
    text: 'I\'ve scouted dozens of venues and The Allen stands apart. It\'s where luxury meets comfort. The Truffle Mushroom Bruschetta and Dal Makhani are absolute showstoppers.',
    rating: 5,
    avatar: 'SP',
  },
];

export const galleryImages = [
  { id: 1, src: '/images/gallery/interior-1.jpg', alt: 'Elegant dining hall with royal blue seating', category: 'interior' },
  { id: 2, src: '/images/gallery/food-1.jpg', alt: 'Signature butter chicken presentation', category: 'food' },
  { id: 3, src: '/images/gallery/interior-2.jpg', alt: 'Gold-lit arched corridor', category: 'interior' },
  { id: 4, src: '/images/gallery/food-2.jpg', alt: 'Artisan dessert plating', category: 'food' },
  { id: 5, src: '/images/gallery/interior-3.jpg', alt: 'Marble flooring and premium furniture', category: 'interior' },
  { id: 6, src: '/images/gallery/food-3.jpg', alt: 'Tandoori platter close-up', category: 'food' },
  { id: 7, src: '/images/gallery/ambience-1.jpg', alt: 'Evening ambience with warm lighting', category: 'ambience' },
  { id: 8, src: '/images/gallery/food-4.jpg', alt: 'Truffle mushroom bruschetta', category: 'food' },
];
