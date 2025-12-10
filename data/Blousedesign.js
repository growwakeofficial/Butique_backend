// backend/data/Blousemodel.js

// ------------ COMMON DETAILS (Updated with your new dispatch text) ------------
const commonDetails = {
  description:
    "Stylish designer blouse suitable for party wear. Comes with soft lining and beautiful embroidery work.",

  specs: [
    "Fabric – Silk/Cotton Mix",
    "Back neck design – Round/Boat",
    "Sleeves – Elbow length",
    "Closure – Back hooks",
  ],

  // ⭐ Updated as per your message
  shippingTime: "Dispatch time – 5 to 7 working days",

  shippingNote:
    "For bulk or customized orders, production time may extend up to 30–45 working days. Kindly read all product details before ordering.",

  points: [
    "Each gown is made to order and dispatched after complete manufacturing.",
    "Dispatch time can vary based on design complexity and stock availability.",
    "Cancellation is not possible once processing starts.",
    "Tracking details will be shared via email/SMS after dispatch",
  ],

  care: `Dry clean recommended. Avoid bleach. Iron on reverse side under low heat.
Handle embroidery gently to avoid thread damage.`,

  estimatedTime: "Dispatch time – 70 to 90 working days",

  note: `Colors may slightly vary due to lighting/camera/monitor differences.
Complaints raised after 30 days from dispatch won't be considered.
Unboxing video required for return/refund requests.`,

  finalNote:
    "Choose your options below and add to cart. Product will be handcrafted after order confirmation.",
};

// ------------------------ BLOUSE DESIGN DATA ------------------------
const Blousedesign = [
  {
    id: "MGBLS1001",
    image: "/image/blouse/blouses1.jpeg",
    images: [
      "/image/blouse/blouses1.jpeg",
      "/image/blouse/blouses2.jpeg",
      "/image/blouse/blouses3.jpeg",
    ],
    minPrice: 1200,
    maxPrice: 1300,
    materialTitle: "Silk Embroidered Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1002",
    image: "/image/blouse/blouses2.jpeg",
    images: [
      "/image/blouse/blouses2.jpeg",
      "/image/blouse/blouses3.jpeg",
      "/image/blouse/blouses4.jpeg",
    ],
    minPrice: 850,
    maxPrice: 950,
    materialTitle: "Cotton Printed Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1003",
    image: "/image/blouse/blouses3.jpeg",
    images: [
      "/image/blouse/blouses3.jpeg",
      "/image/blouse/blouses4.jpeg",
      "/image/blouse/blouses5.jpeg",
    ],
    minPrice: 1950,
    maxPrice: 2150,
    materialTitle: "Designer Party Wear Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1004",
    // ❗ FIXED wrong path (/images → /image)
    image: "/image/blouse/blouses4.jpeg",
    images: [
      "/image/blouse/blouses4.jpeg",
      "/image/blouse/blouses5.jpeg",
      "/image/blouse/blouses6.jpeg",
    ],
    minPrice: 600,
    maxPrice: 699,
    materialTitle: "Simple Casual Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1005",
    image: "/image/blouse/blouses5.jpeg",
    images: [
      "/image/blouse/blouses5.jpeg",
      "/image/blouse/blouses6.jpeg",
      "/image/blouse/blouses7.jpeg",
    ],
    minPrice: 2499,
    maxPrice: 2699,
    materialTitle: "Velvet Embroidered Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1006",
    image: "/image/blouse/blouses6.jpeg",
    images: [
      "/image/blouse/blouses6.jpeg",
      "/image/blouse/blouses7.jpeg",
      "/image/blouse/blouses8.jpeg",
    ],
    minPrice: 1650,
    maxPrice: 1750,
    materialTitle: "Zari Work Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1007",
    image: "/image/blouse/blouses7.jpeg",
    images: [
      "/image/blouse/blouses7.jpeg",
      "/image/blouse/blouses8.jpeg",
      "/image/blouse/blouses9.jpeg",
    ],
    minPrice: 1499,
    maxPrice: 1599,
    materialTitle: "Mirror Work Blouse",
    ...commonDetails,
  },

  {
    id: "MGBLS1008",
    image: "/image/blouse/blouses8.jpeg",
    images: [
      "/image/blouse/blouses8.jpeg",
      "/image/blouse/blouses9.jpeg",
      "/image/blouse/blouses10.jpeg",
    ],
    minPrice: 1299,
    maxPrice: 1399,
    materialTitle: "Lace Pattern Blouse",
    ...commonDetails,
  },
];

export default Blousedesign;
