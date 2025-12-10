// backend/data/Chudidarmodel.js

const commonDetails = {
  description:
    "Premium handcrafted chudidars made with comfort and elegance in mind. Suitable for both daily and festive occasions.",
  specs: [
    "Soft breathable fabric",
    "Perfect stitching with lining",
    "Available in all standard sizes",
  ],
  shippingTime: "Dispatch within 4–7 working days",
  shippingNote:
    "Each chudidar is made to order and carefully inspected before dispatch.",
  points: [
    "Customization available for all sizes",
    "Pre-booking accepted",
    "Delivery time may vary by design",
  ],
  care: "Gentle machine wash or dry clean for best results. Do not bleach.",
  estimatedTime: "5–10 working days for processing and shipping",
  note: `Colors may slightly vary due to lighting/camera/monitor differences.
Unboxing video required for return/refund requests.`,
  finalNote:
    "Choose your preferred chudidar below. Each product is made to order after confirmation.",
};

const chudidarDesign = [
  {
    id: "MGNCHD1001",
    image: "/image/chudidar/chudidar1.jpegx",
    images: [
      "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1299,
    maxPrice: 1699,
    materialTitle: "Cotton Chudidar",
    ...commonDetails,
  },  
  {
    id: "MGNCHD1002",
    image: "/image/chudidar/chudidar2.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1899,
    maxPrice: 2299,
    materialTitle: "Silk Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1003",
    image: "/image/chudidar/chudidar3.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2499,
    maxPrice: 2899,
    materialTitle: "Designer Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1004",
    image: "/image/chudidar/chudidar4.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 999,
    maxPrice: 1399,
    materialTitle: "Casual Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1005",
    image: "/image/chudidar/chudidar5.jpeg",
    images: [
      "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1399,
    maxPrice: 1799,
    materialTitle: "Fancy Cotton Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1006",
    image: "/image/chudidar/chudidar6.jpeg",
    images: [
      "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2099,
    maxPrice: 2599,
    materialTitle: "Traditional Silk Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1007",
    image: "/image/chudidar/chudidar7.jpeg",
    images: [
      "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2699,
    maxPrice: 3199,
    materialTitle: "Party Wear Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1008",
    image: "/image/chudidar/chudidadr8.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1099,
    maxPrice: 1499,
    materialTitle: "Daily Wear Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1009",
    image: "/image/chudidar/chudidar9.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1499,
    maxPrice: 1899,
    materialTitle: "Printed Cotton Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1010",
    image: "/image/chudidar/chudidar10.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2299,
    maxPrice: 2699,
    materialTitle: "Banarasi Silk Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1011",
    image: "/image/chudidar/chudidar11.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2599,
    maxPrice: 2999,
    materialTitle: "Stylish Designer Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1012",
    image: "/image/chudidar/chudidadr12.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1199,
    maxPrice: 1599,
    materialTitle: "Simple Casual Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1013",
    image: "/image/chudidar/chudidar13.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 2999,
    maxPrice: 3499,
    materialTitle: "Velvet Embroidered Chudidar",
    ...commonDetails,
  },
  {
    id: "MGNCHD1014",
    image: "/image/chudidar/chudidar14.jpeg",
    images: [
       "/image/chudidar/chudidar1.jpeg",
      "/image/chudidar/chudidar2.jpeg",
      "/image/chudidar/chudidar3.jpeg",
    ],
    minPrice: 1799,
    maxPrice: 2199,
    materialTitle: "Georgette Fancy Chudidar",
    ...commonDetails,
  },
];

export default chudidarDesign;
``