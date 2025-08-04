const { Product } = require('../models');

const products = [
  {
    name: "Nike Air Max 270",
    description: "The Nike Air Max 270 delivers unrivaled, all-day comfort with the largest Air unit ever.",
    brand: "Nike",
    category: "Running",
    price: 15999.00,
    originalPrice: 18999.00,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Red"],
    stock: 25,
    sku: "NIKE-AM270-001",
    isActive: true,
    isFeatured: true,
    rating: 4.5,
    reviewCount: 128
  },
  {
    name: "Nike Air Force 1",
    description: "The New King of Lifestyle Sneakers",
    brand: "Nike",
    category: "Lifestyle",
    price: 22499.00,
    originalPrice: 24999.00,
    images: [
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Blue", "Black", "White"],
    stock: 18,
    sku: "ADIDAS-UB22-006",
    isActive: true,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 95
  },
  
  {
    name: "Converse All Star City",
    description: "The Converse All Star City brings urban style and classic comfort together in a timeless silhouette.",
    brand: "Converse",
    category: "lifestyle",
    price: 18000.00,
    originalPrice: 20000.00,
    images: [
      "https://images.unsplash.com/photo-1680204101108-d1bf3a7c725d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White", "Grey"],
    stock: 30,
    sku: "CONVERSE-ASC-2024",
    isActive: true,
    isFeatured: false,
    rating: 4.6,
    reviewCount: 57
  },
  {
    name: "Nike Pegasus 42",
    description: "The Nike Pegasus 42 is built for speed and comfort, perfect for runners of all levels.",
    brand: "Nike",
    category: "running",
    price: 40000.00,
    originalPrice: 45000.00,
    images: [
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Blue", "White", "Black"],
    stock: 20,
    sku: "NIKE-PG42-2024",
    isActive: true,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 67
  },
  {
    name: "Nike Dunk Low Panda",
    description: "The Nike Dunk Low Panda features a classic black and white colorway for everyday style.",
    brand: "Nike",
    category: "lifestyle",
    price: 25000.00,
    originalPrice: 27000.00,
    images: [
      "https://images.unsplash.com/photo-1623684225794-a8f1f5037f5c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Black", "White"],
    stock: 40,
    sku: "NIKE-DUNK-PANDA-2024",
    isActive: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 120
  },
  {
    name: "Adidas Blue and White",
    description: "A stylish blue and white Adidas sneaker for everyday comfort and fashion.",
    brand: "Adidas",
    category: "lifestyle",
    price: 30000.00,
    originalPrice: 32000.00,
    images: [
      "https://images.unsplash.com/photo-1620794341491-76be6eeb6946?q=80&w=694&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Blue", "White"],
    stock: 35,
    sku: "ADIDAS-BW-2024",
    isActive: true,
    isFeatured: false,
    rating: 4.7,
    reviewCount: 80
  }
];

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.destroy({ where: {} });
    // Insert new products
    await Product.bulkCreate(products);
    console.log('✅ Products seeded successfully!');
    console.log(`📦 Added ${products.length} products to the database`);
  } catch (error) {
    console.error('❌ Error seeding products:', error);
  }
};

module.exports = { seedProducts, products }; 