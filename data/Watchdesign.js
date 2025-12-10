// backend/data/Watchdesign.js

const commonWatch = {
  description:
    "Premium branded watches designed for daily wear, featuring elegant looks, durable build, and long-lasting performance.",

  specs: [
    "High-precision quartz movement",
    "Scratch-resistant glass dial",
    "Water-resistant body",
    "Stainless steel or leather strap options",
  ],

  shippingTime: "Dispatch time – 3 to 5 working days",

  shippingNote:
    "Products are quality-checked before dispatch. Please verify all details before placing an order. Express shipping not available after order confirmation.",

  points: [
    "Packed in premium protective box",
    "Warranty included for selected models",
    "Free size adjustments available for metal strap watches",
    "Ideal for gifting and personal use",
  ],

  care: `Wipe with soft dry cloth. 
Avoid chemicals, heat exposure and direct water contact. 
Store in a cool dry place when not in use.`,

  estimatedTime: "Delivery time – 4 to 7 working days",

  note: `Note: Slight color variation may occur due to lighting or monitor settings.  
Unboxing video is mandatory for any return or damage claims.`,

  finalNote:
    "Choose your desired watch below and add it to your cart. Each model is carefully inspected before dispatch.",
};

const WatchDesign = [
  {
    id: "MGWCH1001",
    image: "/image/watch/watch8.jpeg",
    images: [
      "/image/watch/watch1.jpeg",
      "/image/watch/watch2.jpeg",
      "/image/watch/watch3.jpeg",
    ],
    minPrice: 1999,
    maxPrice: 2499,
    materialTitle: "Classic Leather Watch",
    ...commonWatch,
  },

  {
    id: "MGWCH1002",
    image: "/image/watch/watch2.jpeg",
    images: [
      "/image/watch/watch3.jpeg",
      "/image/watch/watch4.jpeg",
      "/image/watch/watch5.jpeg",
    ],
    minPrice: 1499,
    maxPrice: 1899,
    materialTitle: "Elegant Premium Watch",
    ...commonWatch,
  },

  {
    id: "MGWCH1003",
    image: "/image/watch/watch3.jpeg",
    images: [
      "/image/watch/watch6.jpeg",
      "/image/watch/watch7.jpeg",
      "/image/watch/watch8.jpeg",
    ],
    minPrice: 1299,
    maxPrice: 1599,
    materialTitle: "Stainless Steel Luxury Watch",
    ...commonWatch,
  },

  {
    id: "MGWCH1004",
    image: "/image/watch/watch9.jpeg",
    images: [
      "/image/watch/watch5.jpeg",
      "/image/watch/watch8.jpeg",
      "/image/watch/watch4.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1299,
    materialTitle: "Modern Digital Sports Watch",
    ...commonWatch,
  },
  
  {
    id: "MGWCH1005",
    image: "/image/watch/watch3.jpeg",
    images: [
      "/image/watch/watch11.jpeg",
      "/image/watch/watch7.jpeg",
      "/image/watch/watch2.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1299,
    materialTitle: "Modern Digital Sports Watch",
    ...commonWatch,
  },

    {
    id: "MGWCH1006",
    image: "/image/watch/watch13.jpeg",
    images: [
      "/image/watch/watch9.jpeg",
      "/image/watch/watch10.jpeg",
      "/image/watch/watch8.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1299,
    materialTitle: "Modern Digital Sports Watch",
    ...commonWatch,
  },
  
    {
    id: "MGWCH1007",
    image: "/image/watch/watch11.jpeg",
    images: [
      "/image/watch/watch9.jpeg",
      "/image/watch/watch2.jpeg",
      "/image/watch/watch6.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1299,
    materialTitle: "Modern Digital Sports Watch",
    ...commonWatch,
  },

    {
    id: "MGWCH1008",
    image: "/image/watch/watch10.jpeg",
    images: [
      "/image/watch/watch7.jpeg",
      "/image/watch/watch4.jpeg",
      "/image/watch/watch8.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1299,
    materialTitle: "Modern Digital Sports Watch",
    ...commonWatch,
  },

  


];

export default WatchDesign;
