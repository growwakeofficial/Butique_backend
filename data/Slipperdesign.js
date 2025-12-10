// backend/data/Sippermodel.js
const commonDetails = {
  description:
    "Trendy and comfortable slippers suitable for daily wear. Designed with durable materials for long-lasting comfort.",
  specs: [
    "Material – Rubber / EVA Foam",
    "Sole Type – Anti-slip sole",
    "Pattern – Plain / Printed / Textured",
    "Available Sizes – 5 to 10 (UK)",
  ], 
  shippingTime: "Dispatch time – 5 working days",
  shippingNote:
    "For bulk orders or customized branding, production time may extend up to 30 working days.",
  points: [
    "Products are freshly manufactured post order confirmation.",
    "Dispatch time may vary depending on stock availability.",
    "Cancellation not available once shipped.",
    "Tracking details will be shared via email/SMS after dispatch.",
  ],
  care: `Wipe gently with a damp cloth. Avoid machine washing. 
Keep away from direct sunlight for prolonged periods.`,
  estimatedTime: "Dispatch time – 7 to 10 working days for bulk orders",
  note: `Color shades may vary slightly due to lighting and monitor differences. 
Return accepted only for unused items within 7 days of delivery.`,
  finalNote:
    "Select your preferred size and design below. Perfect for both indoor and outdoor comfort wear.",
};

const Sipperdesign = [
  {
    id: "MGSLP1001",
    image: "/image/slipper/slipper1.jpeg",
    images: [
      "/image/slipper/slipper1.jpeg",
      "/image/slipper/slipper2.jpeg",
      "/image/slipper/slipper3.jpeg",
    ],
    minPrice: 499,
    maxPrice: 599,
    materialTitle: "Classic Rubber Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1002",
    image: "/image/slipper/slipper2.jpeg",
    images: [
      "/image/slipper/slipper2.jpeg",
      "/image/slipper/slipper3.jpeg",
      "/image/slipper/slipper4.jpeg",
    ],
    minPrice: 699,
    maxPrice: 799,
    materialTitle: "Soft Foam Daily Wear Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1003",
    image: "/image/slipper/slipper3.jpeg",
    images: [
      "/image/slipper/slipper3.jpeg",
      "/image/slipper/slipper4.jpeg",
      "/image/slipper/slipper5.jpeg",
    ],
    minPrice: 899,
    maxPrice: 999,
    materialTitle: "Printed Casual Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1004",
    image: "/image/slipper/slipper4.jpeg",
    images: [
      "/image/slipper/slipper4.jpeg",
      "/image/slipper/slipper5.jpeg",
      "/image/slipper/slipper6.jpeg",
    ],
    minPrice: 749,
    maxPrice: 849,
    materialTitle: "Cushioned Flip-Flop",
    ...commonDetails,
  },
  {
    id: "MGSLP1005",
    image: "/image/slipper/slipper5.jpeg",
    images: [
      "/image/slipper/slipper5.jpeg",
      "/image/slipper/slipper6.jpeg",
      "/image/slipper/slipper7.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1099,
    materialTitle: "Stylish Beach Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1006",
    image: "/image/slipper/slipper6.jpeg",
    images: [
      "/image/slipper/slipper6.jpeg",
      "/image/slipper/slipper7.jpeg",
      "/image/slipper/slipper8.jpeg",
    ],
    minPrice: 1199,
    maxPrice: 1299,
    materialTitle: "Comfort Grip Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1007",
    image: "/image/slipper/slipper7.jpeg",
    images: [
      "/image/slipper/slipper7.jpeg",
      "/image/slipper/slipper8.jpeg",
      "/image/slipper/slipper9.jpeg",
    ],
    minPrice: 899,
    maxPrice: 999,
    materialTitle: "Designer Soft Slipper",
    ...commonDetails,
  },
  {
    id: "MGSLP1008",
    image: "/image/slipper/slipper8.jpeg",
    images: [
      "/image/slipper/slipper8.jpeg",
      "/image/slipper/slipper9.jpeg",
      "/image/slipper/slipper10.jpeg",
    ],
    minPrice: 699,
    maxPrice: 799,
    materialTitle: "Everyday Use Slipper",
    ...commonDetails,
  },
];

export default Sipperdesign;
