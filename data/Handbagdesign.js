const commonDetails = {
  description:
    "Elegant and durable handbags designed for everyday use and special occasions. Each piece is handcrafted with high-quality materials.",
  specs: [
    "Material – Premium PU Leather",
    "Closure – Magnetic Snap / Zip",
    "Compartments – 2 main + 1 zip pocket",
    "Handle Type – Dual Shoulder Straps",
  ],
  shippingTime: "Dispatch time – 5 working days",
  shippingNote:
    "For lower price with normal delivery (90 working days), bulk order option available. Please read all details carefully before placing order.",
  points: [
    "Each handbag is made to order and dispatched post manufacturing.",
    "Dispatch time may vary slightly based on design complexity.",
    "No cancellation once processing begins.",
    "Tracking details shared after dispatch via email/SMS.",
  ],
  care: `Clean with a soft, dry cloth. Avoid contact with water and harsh chemicals. 
Store in a cool, dry place away from direct sunlight.`,
  estimatedTime: "Dispatch time – 70 to 90 working days",
  note: `Color tone may slightly vary due to lighting or device display. 
Complaints after 30 days of dispatch will not be accepted. 
Unboxing video required for refund or exchange.`,
  finalNote:
    "Choose your preferred color and add to cart. Your handbag will be crafted after order confirmation.",
};

const Handbagdesign = [
  {
    id: "HBAG1001",
    image: "/image/handbag/handbag1.jpeg",
    images: [
      "/image/handbag/handbag1.jpeg",
      "/image/handbag/handbag2.jpeg",
      "/image/handbag/handbag3.jpeg",
    ],
    minPrice: 2499,
    maxPrice: 2699,
    materialTitle: "Classic Leather Handbag",
    ...commonDetails,
  },
  {
    id: "HBAG1002",
    image: "/image/handbag/handbag2.jpeg",
    images: [
      "/image/handbag/handbag2.jpeg",
      "/image/handbag/handbag3.jpeg",
      "/image/handbag/handbag4.jpeg",
    ],
    minPrice: 1899,
    maxPrice: 2099,
    materialTitle: "Stylish Tote Bag",
    ...commonDetails,
  },
  {
    id: "HBAG1003",
    image: "/image/handbag/handbag3.jpeg",
    images: [
      "/image/handbag/handbag3.jpeg",
      "/image/handbag/handbag4.jpeg",
      "/image/handbag/handbag5.jpeg",
    ],
    minPrice: 1599,
    maxPrice: 1799,
    materialTitle: "Trendy Shoulder Bag",
    ...commonDetails,
  },
  {
    id: "HBAG1004",
    image: "/image/handbag/handbag4.jpeg",
    images: [
      "/image/handbag/handbag4.jpeg",
      "/image/handbag/handbag5.jpeg",
      "/image/handbag/handbag6.jpeg",
    ],
    minPrice: 2999,
    maxPrice: 3199,
    materialTitle: "Designer Party Handbag",
    ...commonDetails,
  },
  {
    id: "HBAG1005",
    image: "/image/handbag/handbag5.jpeg",
    images: [
      "/image/handbag/handbag5.jpeg",
      "/image/handbag/handbag6.jpeg",
      "/image/handbag/handbag7.jpeg",
    ],
    minPrice: 1799,
    maxPrice: 1999,
    materialTitle: "Soft PU Handbag",
    ...commonDetails,
  },
  {
    id: "HBAG1006",
    image: "/image/handbag/handbag6.jpeg",
    images: [
      "/image/handbag/handbag6.jpeg",
      "/image/handbag/handbag7.jpeg",
      "/image/handbag/handbag8.jpeg",
    ],
    minPrice: 3299,
    maxPrice: 3499,
    materialTitle: "Luxury Chain Handbag",
    ...commonDetails,
  },
  {
    id: "HBAG1007",
    image: "/image/handbag/handbag7.jpeg",
    images: [
      "/image/handbag/handbag7.jpeg",
      "/image/handbag/handbag8.jpeg",
      "/image/handbag/handbag9.jpeg",
    ],
    minPrice: 2499,
    maxPrice: 2699,
    materialTitle: "Textured Office Bag",
    ...commonDetails,
  },
  {
    id: "HBAG1008",
    image: "/image/handbag/handbag8.jpeg",
    images: [
      "/image/handbag/handbag8.jpeg",
      "/image/handbag/handbag9.jpeg",
      "/image/handbag/handbag10.jpeg",
    ],
    minPrice: 2799,
    maxPrice: 2999,
    materialTitle: "Elegant Sling Bag",
    ...commonDetails,
  },
];

export default Handbagdesign;
