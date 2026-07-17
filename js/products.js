const productsDB = [
  {
    id: 1,
    name: "Modern Minimalist Sofa",
    category: "furniture",
    price: 899,
    images: [
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg",
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
    ],
    description: "A beautifully crafted minimalist sofa with premium fabric and a solid wood frame. Perfect for contemporary living spaces. Its neutral tone blends seamlessly with any decor.",
    specs: ["Dimensions: 84\"W x 35\"D x 30\"H", "Material: Premium Fabric, Solid Wood", "Weight: 120 lbs", "Color: Neutral Grey"]
  },
  {
    id: 2,
    name: "Italian Marble Dining Table",
    category: "furniture",
    price: 1450,
    images: [
      "https://images.pexels.com/photos/279648/pexels-photo-279648.jpeg",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg",
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg"
    ],
    description: "Luxurious dining table crafted from authentic Italian marble. Seats 6 comfortably and serves as a stunning centerpiece for your dining room.",
    specs: ["Dimensions: 72\"L x 36\"W x 30\"H", "Material: Italian Marble, Metal Base", "Weight: 250 lbs", "Seats: Up to 6"]
  },
  {
    id: 3,
    name: "Ceramic Floor Tiles - Onyx",
    category: "surfaces",
    price: 45,
    images: [
      "https://images.pexels.com/photos/2088523/pexels-photo-2088523.jpeg",
      "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg",
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg",
      "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg"
    ],
    description: "High-gloss ceramic floor tiles featuring a striking onyx pattern. Durable, easy to clean, and adds an instant touch of luxury to any room.",
    specs: ["Size: 24\" x 24\" per tile", "Material: Ceramic", "Finish: High-Gloss Onyx", "Coverage: 16 sq ft per box"]
  },
  {
    id: 4,
    name: "Abstract Wall Art",
    category: "decor",
    price: 120,
    images: [
      "https://images.pexels.com/photos/1085023/pexels-photo-1085023.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg",
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg"
    ],
    description: "Hand-painted abstract canvas art with gold leaf accents. Brings life and texture to empty walls.",
    specs: ["Dimensions: 36\"W x 48\"H", "Medium: Acrylic and Gold Leaf", "Frame: Floating Gold Frame", "Weight: 8 lbs"]
  },
  {
    id: 5,
    name: "Freestanding Soaking Tub",
    category: "bath",
    price: 1250,
    images: [
      "https://images.pexels.com/photos/3288102/pexels-photo-3288102.jpeg",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg",
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
      "https://images.pexels.com/photos/279648/pexels-photo-279648.jpeg"
    ],
    description: "Ergonomically designed freestanding acrylic bathtub. Offers deep soaking for ultimate relaxation.",
    specs: ["Dimensions: 59\"L x 29\"W x 23\"H", "Capacity: 55 Gallons", "Material: Premium Acrylic", "Installation: Freestanding"]
  },
  {
    id: 6,
    name: "Teak Wood Coffee Table",
    category: "furniture",
    price: 350,
    images: [
      "https://images.pexels.com/photos/245208/pexels-photo-245208.jpeg",
      "https://images.pexels.com/photos/1080696/pexels-photo-1080696.jpeg",
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg"
    ],
    description: "Solid teak coffee table with a natural finish. Features a spacious lower shelf for magazines and decor.",
    specs: ["Dimensions: 48\"L x 24\"W x 18\"H", "Material: Solid Teak Wood", "Finish: Natural Oil", "Weight: 45 lbs"]
  },
  {
    id: 7,
    name: "Geometric Accent Rug",
    category: "decor",
    price: 210,
    images: [
      "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg",
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg",
      "https://images.pexels.com/photos/1085023/pexels-photo-1085023.jpeg"
    ],
    description: "Hand-tufted wool rug featuring a bold geometric pattern. Soft underfoot and durable for high traffic areas.",
    specs: ["Size: 5' x 8'", "Material: 100% Wool", "Pile Height: 0.5 inches", "Care: Vacuum regularly"]
  },
  {
    id: 8,
    name: "Brushed Gold Faucet",
    category: "bath",
    price: 185,
    images: [
      "https://images.pexels.com/photos/321159/pexels-photo-321159.jpeg",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg",
      "https://images.pexels.com/photos/3288102/pexels-photo-3288102.jpeg",
      "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg"
    ],
    description: "Modern bathroom sink faucet in a stunning brushed gold finish. Resists fingerprints and water spots.",
    specs: ["Height: 7.5 inches", "Spout Reach: 5 inches", "Material: Solid Brass", "Finish: Brushed Gold"]
  },
  {
    id: 9,
    name: "Matte Black Kitchen Tiles",
    category: "surfaces",
    price: 55,
    images: [
      "https://images.pexels.com/photos/2089601/pexels-photo-2089601.jpeg",
      "https://images.pexels.com/photos/2088523/pexels-photo-2088523.jpeg",
      "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg",
      "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg"
    ],
    description: "Sleek matte black subway tiles. Perfect for kitchen backsplashes to create a moody, modern aesthetic.",
    specs: ["Size: 3\" x 6\" per tile", "Material: Ceramic", "Finish: Matte Black", "Coverage: 10 sq ft per box"]
  },
  {
    id: 10,
    name: "Velvet Accent Chair",
    category: "furniture",
    price: 420,
    images: [
      "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg",
      "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg",
      "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg",
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"
    ],
    description: "Plush velvet armchair with brass-finished legs. Available in deep emerald or rich navy blue.",
    specs: ["Dimensions: 30\"W x 32\"D x 34\"H", "Material: Velvet, Metal Legs", "Seat Height: 18 inches", "Weight Capacity: 250 lbs"]
  },
  {
    id: 11,
    name: "Crystal Chandelier",
    category: "decor",
    price: 580,
    images: [
      "https://images.pexels.com/photos/1036859/pexels-photo-1036859.jpeg",
      "https://images.pexels.com/photos/1085023/pexels-photo-1085023.jpeg",
      "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg",
      "https://images.pexels.com/photos/279648/pexels-photo-279648.jpeg"
    ],
    description: "Elegant multi-tier crystal chandelier. Casts brilliant, sparkling light across the room.",
    specs: ["Dimensions: 24\"Dia x 30\"H", "Material: Crystal, Chrome", "Bulbs: 6 x 40W Candelabra (not included)", "Weight: 22 lbs"]
  },
  {
    id: 12,
    name: "Stone Wash Basin",
    category: "bath",
    price: 320,
    images: [
      "https://images.pexels.com/photos/291669/pexels-photo-291669.jpeg",
      "https://images.pexels.com/photos/321159/pexels-photo-321159.jpeg",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg",
      "https://images.pexels.com/photos/3288102/pexels-photo-3288102.jpeg"
    ],
    description: "Natural river stone vessel sink. Each piece is uniquely shaped and adds an organic feel to your bathroom.",
    specs: ["Dimensions: Approx. 18\"L x 14\"W x 6\"H", "Material: Natural River Stone", "Installation: Vessel/Countertop", "Weight: 35 lbs"]
  }
];
