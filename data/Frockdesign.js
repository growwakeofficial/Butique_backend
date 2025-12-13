// backend/data/Frockdesign.js

const commonDetails = {
  description:
    "Elegant semi-spange slit top perfect for both casual and festive occasions. Made from high-quality fabric with beautiful finishing and detailing.",
  specs: [
    "Top length – 47 inches",
    "Sleeves – 12 inches",
    "Bottom – 38 inches",
    "Neck – 5½ inches",
  ],
  shippingTime: "Dispatch time – 5 working days",
  shippingNote:
    "If you prefer a lower price with normal delivery (90 working days), opt for the bulk production version. It’s ideal for larger orders but requires additional time. Please review all details before placing an order.",
  points: [
    "Products are manufactured post-order confirmation.",
    "Dispatch updates shared via SMS/Email after shipping.",
    "Manufacturing time may vary slightly depending on design.",
    "Order cancellation or express shipping unavailable once processing begins.",
    "Please read all terms carefully before purchasing.",
  ],
  care: `Dry clean recommended for best results. If washing at home, use mild detergent and cold water. 
Do not bleach or wring. Iron inside-out at low temperature. Handle handcrafted embroidery or prints delicately.`,
  estimatedTime: "Dispatch time – 70 to 90 working days",
  note: `Note: Product color may slightly vary due to lighting, camera, or monitor differences. 
Tracking complaints raised after 30 days from dispatch will not be accepted. 
Unboxing video is mandatory for return or refund claims.`,
  finalNote:
    "Choose your desired frock from below and add it to your cart. Each piece is custom-made after you place the order.",
};

const Frockdesign = [
  {
    id: "MGNFRK1001",
    image: "/image/frock/frock1.jpeg",
    images: [
      "/image/frock/frock1.jpeg",
      "/image/frock/frock2.jpeg",
      "/image/frock/frock3.jpeg",
    ],
    minPrice: 599,
    maxPrice: 699,
    materialTitle: "Semi Spange Slit Top",
    ...commonDetails,
  },
  {
    id: "MGNFRK1002",
    image: "/image/frock/frock2.jpeg",
    images: [
      "/image/frock/frock2.jpeg",
      "/image/frock/frock3.jpeg",
      "/image/frock/frock4.jpeg",
    ],
    minPrice: 1299,
    maxPrice: 1399,
    materialTitle: "Viscose Georgette Slit Top",
    ...commonDetails,
  },
  {
    id: "MGNFRK1003",
    image: "/image/frock/frock3.jpeg",
    images: [
      "/image/frock/frock3.jpeg",
      "/image/frock/frock4.jpeg",
      "/image/frock/frock5.jpeg",
    ],
    minPrice: 899,
    maxPrice: 999,
    materialTitle: "Soft Cotton Party Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1004",
    image: "/image/frock/frock4.jpeg",
    images: [
      "/image/frock/frock4.jpeg",
      "/image/frock/frock5.jpeg",
      "/image/frock/frock6.jpeg",
    ],
    minPrice: 2199,
    maxPrice: 2399,
    materialTitle: "Designer Premium Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1005",
    image: "/image/frock/frock5.jpeg",
    images: [
      "/image/frock/frock5.jpeg",
      "/image/frock/frock6.jpeg",
      "/image/frock/frock7.jpeg",
    ],
    minPrice: 699,
    maxPrice: 799,
    materialTitle: "Simple Kids Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1006",
    image: "/image/frock/frock6.jpeg",
    images: [
      "/image/frock/frock6.jpeg",
      "/image/frock/frock7.jpeg",
      "/image/frock/frock8.jpeg",
    ],
    minPrice: 1599,
    maxPrice: 1799,
    materialTitle: "Floral Embroidered Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1007",
    image: "/image/frock/frock7.jpeg",
    images: [
      "/image/frock/frock7.jpeg",
      "/image/frock/frock8.jpeg",
      "/image/frock/frock9.jpeg",
    ],
    minPrice: 1199,
    maxPrice: 1299,
    materialTitle: "Printed Rayon Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1008",
    image: "/image/frock/frock8.jpeg",
    images: [
      "/image/frock/frock8.jpeg",
      "/image/frock/frock9.jpeg",
      "/image/frock/frock10.jpeg",
    ],
    minPrice: 2499,
    maxPrice: 2699,
    materialTitle: "Velvet Evening Gown Frock",
    ...commonDetails,
  },
  {
    id: "MGNFRK1009",
    image: "/image/frock/frock9.jpeg",
    images: [
      "/image/frock/frock9.jpeg",
      "/image/frock/frock10.jpeg",
      "/image/frock/frock11.jpeg",
    ],
    minPrice: 1599,
    maxPrice: 1799,
    materialTitle: "Lace Layered Party Frock",
    ...commonDetails,
  },
];

export default Frockdesign;
