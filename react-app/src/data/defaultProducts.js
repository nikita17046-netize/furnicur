export const defaultProducts = [
  // Offer 1: 20% OFF
  {
    id: 1,
    name: "Velvet Lounge Sofa",
    category: "furniture",
    price: 35000,
    images: ["https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg"],
    description: "Premium velvet lounge sofa for maximum comfort and style.",
    specs: ["Dimensions: 84\"W x 35\"D", "Material: Velvet", "Color: Emerald Green"],
    offer: {
      originalPrice: 43750,
      discountPrice: 35000,
      offerText: "20% OFF",
      description: "Premium comfort with limited stock available."
    }
  },
  {
    id: 2,
    name: "Teak Wood Coffee Table",
    category: "furniture",
    price: 14800,
    images: ["https://images.pexels.com/photos/245208/pexels-photo-245208.jpeg"],
    description: "Solid teak coffee table with a natural finish.",
    specs: ["Dimensions: 48\"L x 24\"W", "Material: Solid Teak"],
    offer: {
      originalPrice: 18500,
      discountPrice: 14800,
      offerText: "20% OFF",
      description: "Enhance your living room with solid teak."
    }
  },
  {
    id: 3,
    name: "Minimalist Dining Chair",
    category: "furniture",
    price: 4800,
    images: ["https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg"],
    description: "Perfect for modern dining setups with exceptional durability.",
    specs: ["Material: Solid Wood", "Style: Minimalist"],
    offer: {
      originalPrice: 6000,
      discountPrice: 4800,
      offerText: "20% OFF",
      description: "Modern minimalist design at a discount."
    }
  },
  {
    id: 13,
    name: "Oak Bookshelf",
    category: "furniture",
    price: 12000,
    images: ["https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg"], // placeholder
    description: "Solid oak bookshelf with 5 tiers.",
    specs: ["Material: Solid Oak", "Style: Modern"],
    offer: {
      originalPrice: 15000,
      discountPrice: 12000,
      offerText: "20% OFF",
      description: "Organize in style with premium oak."
    }
  },

  // Offer 2: FLAT 15% OFF
  {
    id: 4,
    name: "Italian Marble Slab",
    category: "marble",
    price: 12000,
    images: ["https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg"],
    description: "Authentic imported marble slab for luxurious surfaces.",
    specs: ["Dimensions: 8ft x 4ft", "Finish: High Gloss"],
    offer: {
      originalPrice: 14117,
      discountPrice: 12000,
      offerText: "FLAT 15% OFF",
      description: "Code: MARBLE15 - Elevate your surfaces."
    }
  },
  {
    id: 5,
    name: "Onyx Black Floor Tiles",
    category: "tiles",
    price: 720,
    images: ["https://images.pexels.com/photos/2088523/pexels-photo-2088523.jpeg"],
    description: "High-gloss ceramic floor tiles featuring a striking onyx pattern.",
    specs: ["Size: 24\" x 24\"", "Coverage: 16 sq ft/box"],
    offer: {
      originalPrice: 847,
      discountPrice: 720,
      offerText: "FLAT 15% OFF",
      description: "Luxurious onyx tiles for premium spaces."
    }
  },
  {
    id: 6,
    name: "Matte Slate Wall Tiles",
    category: "tiles",
    price: 935,
    images: ["https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg"],
    description: "Clean, elegant matte slate tiles for contemporary walls.",
    specs: ["Size: 12\" x 24\"", "Material: Slate Ceramic"],
    offer: {
      originalPrice: 1100,
      discountPrice: 935,
      offerText: "FLAT 15% OFF",
      description: "Perfect matte finish for modern walls."
    }
  },
  {
    id: 14,
    name: "Granite Countertop",
    category: "marble",
    price: 8500,
    images: ["https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg"], // placeholder
    description: "Durable granite countertop for kitchens.",
    specs: ["Size: Custom", "Finish: Polished"],
    offer: {
      originalPrice: 10000,
      discountPrice: 8500,
      offerText: "FLAT 15% OFF",
      description: "Premium granite at a discounted rate."
    }
  },

  // Offer 3: FREE INSTALL & ₹5000 OFF
  {
    id: 7,
    name: "Premium Bathtub",
    category: "bath",
    price: 45000,
    images: ["https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg"],
    description: "Ergonomic freestanding acrylic bathtub with a sleek design.",
    specs: ["Capacity: 60 Gallons", "Installation: Freestanding"],
    offer: {
      originalPrice: 50000,
      discountPrice: 45000,
      offerText: "FREE INSTALL & ₹5000 OFF",
      description: "Ends This Weekend. Free professional installation included."
    }
  },
  {
    id: 8,
    name: "Stone Wash Basin",
    category: "bath",
    price: 7500,
    images: ["https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg"],
    description: "Natural river stone vessel sink. Uniquely shaped.",
    specs: ["Material: Natural River Stone", "Installation: Countertop"],
    offer: {
      originalPrice: 12500,
      discountPrice: 7500,
      offerText: "FREE INSTALL & ₹5000 OFF",
      description: "Natural aesthetic with free installation."
    }
  },
  {
    id: 9,
    name: "Brushed Gold Faucet",
    category: "bath",
    price: 6500,
    images: ["https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg"],
    description: "Modern bathroom sink faucet in a stunning brushed gold finish.",
    specs: ["Material: Solid Brass", "Finish: Brushed Gold"],
    offer: {
      originalPrice: 11500,
      discountPrice: 6500,
      offerText: "FREE INSTALL & ₹5000 OFF",
      description: "Complete your bath with premium gold fixtures."
    }
  },
  {
    id: 15,
    name: "Rainfall Shower Head",
    category: "bath",
    price: 15000,
    images: ["https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"], // placeholder
    description: "Luxury stainless steel rainfall shower head.",
    specs: ["Size: 12\" x 12\"", "Finish: Chrome"],
    offer: {
      originalPrice: 20000,
      discountPrice: 15000,
      offerText: "FREE INSTALL & ₹5000 OFF",
      description: "Transform your shower experience."
    }
  },

  // Offer 4: BUY 2 GET 1 (33% OFF Applied)
  {
    id: 10,
    name: "Abstract Canvas Art",
    category: "decor",
    price: 10000,
    images: ["https://images.pexels.com/photos/1085023/pexels-photo-1085023.jpeg"],
    description: "Hand-painted abstract canvas art with gold leaf accents.",
    specs: ["Dimensions: 36\"W x 48\"H", "Medium: Acrylic & Gold Leaf"],
    offer: {
      originalPrice: 15000,
      discountPrice: 10000,
      offerText: "BUY 2 GET 1 (33% OFF)",
      description: "Mix and match decors. 33% off equivalent applied."
    }
  },
  {
    id: 11,
    name: "Geometric Accent Rug",
    category: "decor",
    price: 6333,
    images: ["https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg"],
    description: "Hand-tufted wool rug featuring a bold geometric pattern.",
    specs: ["Size: 5' x 8'", "Material: 100% Wool"],
    offer: {
      originalPrice: 9500,
      discountPrice: 6333,
      offerText: "BUY 2 GET 1 (33% OFF)",
      description: "Mix and match decors. 33% off equivalent applied."
    }
  },
  {
    id: 12,
    name: "Crystal Chandelier",
    category: "decor",
    price: 28140,
    images: ["https://images.pexels.com/photos/1036859/pexels-photo-1036859.jpeg"],
    description: "Elegant multi-tier crystal chandelier casting brilliant light.",
    specs: ["Dimensions: 24\"Dia", "Material: Crystal & Chrome"],
    offer: {
      originalPrice: 42000,
      discountPrice: 28140,
      offerText: "BUY 2 GET 1 (33% OFF)",
      description: "Mix and match decors. 33% off equivalent applied."
    }
  },
  {
    id: 16,
    name: "Brass Table Lamp",
    category: "decor",
    price: 3350,
    images: ["https://images.pexels.com/photos/112811/pexels-photo-112811.jpeg"], // placeholder
    description: "Vintage brass table lamp with a warm glow.",
    specs: ["Material: Brass", "Power: 40W"],
    offer: {
      originalPrice: 5000,
      discountPrice: 3350,
      offerText: "BUY 2 GET 1 (33% OFF)",
      description: "Mix and match decors. 33% off equivalent applied."
    }
  }
];
