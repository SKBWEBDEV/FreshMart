export const PRODUCTS = [
  { id:1, name:"Fresh Broccoli", price:2.99, oldPrice:3.99, category:"Vegetables", rating:4.8, reviews:124, badge:"Organic", img:"🥦", stock:50 },
  { id:2, name:"Ripe Tomatoes", price:1.99, oldPrice:2.49, category:"Vegetables", rating:4.6, reviews:98, badge:"Fresh", img:"🍅", stock:80 },
  { id:3, name:"Organic Carrots", price:1.49, oldPrice:null, category:"Vegetables", rating:4.7, reviews:76, badge:"Organic", img:"🥕", stock:60 },
  { id:4, name:"Green Spinach", price:2.49, oldPrice:3.00, category:"Vegetables", rating:4.5, reviews:55, badge:"Fresh", img:"🥬", stock:40 },
  { id:5, name:"Red Bell Pepper", price:3.49, oldPrice:4.00, category:"Vegetables", rating:4.9, reviews:200, badge:"Hot Deal", img:"🫑", stock:30 },
  { id:6, name:"Sweet Corn", price:0.99, oldPrice:null, category:"Vegetables", rating:4.4, reviews:88, badge:"Fresh", img:"🌽", stock:100 },
  { id:7, name:"Navel Orange", price:3.99, oldPrice:4.99, category:"Fruits", rating:4.8, reviews:150, badge:"Organic", img:"🍊", stock:70 },
  { id:8, name:"Green Apple", price:2.99, oldPrice:null, category:"Fruits", rating:4.6, reviews:112, badge:"Fresh", img:"🍏", stock:90 },
  { id:9, name:"Banana Bunch", price:1.29, oldPrice:1.79, category:"Fruits", rating:4.7, reviews:300, badge:"Best Seller", img:"🍌", stock:120 },
  { id:10, name:"Strawberries", price:4.99, oldPrice:5.99, category:"Fruits", rating:4.9, reviews:220, badge:"Organic", img:"🍓", stock:25 },
  { id:11, name:"Blueberries", price:5.49, oldPrice:6.49, category:"Fruits", rating:4.8, reviews:180, badge:"Organic", img:"🫐", stock:35 },
  { id:12, name:"Watermelon", price:6.99, oldPrice:8.00, category:"Fruits", rating:4.5, reviews:90, badge:"Fresh", img:"🍉", stock:20 },
  { id:13, name:"Whole Milk 1L", price:1.89, oldPrice:2.20, category:"Dairy", rating:4.7, reviews:400, badge:"Fresh", img:"🥛", stock:200 },
  { id:14, name:"Greek Yogurt", price:3.49, oldPrice:null, category:"Dairy", rating:4.8, reviews:175, badge:"Probiotic", img:"🍦", stock:60 },
  { id:15, name:"Cheddar Cheese", price:4.99, oldPrice:5.99, category:"Dairy", rating:4.6, reviews:130, badge:"Aged", img:"🧀", stock:45 },
  { id:16, name:"Farm Eggs (12)", price:3.99, oldPrice:4.49, category:"Dairy", rating:4.9, reviews:500, badge:"Free Range", img:"🥚", stock:150 },
  { id:17, name:"White Bread", price:2.49, oldPrice:2.99, category:"Bakery", rating:4.4, reviews:80, badge:"Fresh Baked", img:"🍞", stock:40 },
  { id:18, name:"Sourdough Loaf", price:5.99, oldPrice:null, category:"Bakery", rating:4.9, reviews:160, badge:"Artisan", img:"🫓", stock:20 },
  { id:19, name:"Organic Honey", price:8.99, oldPrice:10.99, category:"Pantry", rating:4.9, reviews:250, badge:"Raw", img:"🍯", stock:55 },
  { id:20, name:"Olive Oil 500ml", price:9.99, oldPrice:11.99, category:"Pantry", rating:4.8, reviews:310, badge:"Extra Virgin", img:"🫒", stock:65 },
];

export const CATEGORIES = ["All", "Vegetables", "Fruits", "Dairy", "Bakery", "Pantry"];

export const BLOGS = [
  { id:1, title:"10 Benefits of Eating Organic", date:"May 10, 2026", cat:"Health", img:"🌿", excerpt:"Discover why switching to organic produce can transform your health and wellbeing." },
  { id:2, title:"Seasonal Eating Guide – Summer 2026", date:"May 5, 2026", cat:"Nutrition", img:"☀️", excerpt:"Learn which fruits and vegetables are in peak season and how to use them." },
  { id:3, title:"Farm to Table: Our Story", date:"Apr 28, 2026", cat:"About Us", img:"🚜", excerpt:"How we built direct relationships with local farmers to bring you the freshest produce." },
  { id:4, title:"5 Easy Green Smoothie Recipes", date:"Apr 20, 2026", cat:"Recipes", img:"🥤", excerpt:"Quick and delicious smoothie recipes packed with vitamins and minerals." },
];

export const ORDERS = [
  { id:"ORD-0012", date:"May 20, 2026", status:"Delivered", total:34.97, items:4 },
  { id:"ORD-0011", date:"May 12, 2026", status:"Delivered", total:22.45, items:3 },
  { id:"ORD-0010", date:"May 3, 2026", status:"Delivered", total:58.20, items:7 },
];

export const FAQS = [
  { q:"How fresh are your products?", a:"All products are sourced daily from local farms and delivered within 24 hours of harvest to ensure maximum freshness." },
  { q:"Do you offer free delivery?", a:"Yes! We offer free delivery on all orders over $50. Orders below $50 have a flat delivery fee of $4.99." },
  { q:"Can I return or exchange items?", a:"If you're not satisfied with any item, contact us within 48 hours of delivery and we'll arrange a replacement or full refund." },
  { q:"Are your products certified organic?", a:"Products labeled 'Organic' carry valid USDA organic certification. You can view certificates on each product's detail page." },
  { q:"How do I track my order?", a:"Once your order is dispatched, you'll receive an email with a tracking link. You can also track from your account dashboard." },
  { q:"What payment methods do you accept?", a:"We accept all major credit/debit cards, PayPal, and digital wallets including Apple Pay and Google Pay." },
];