// backend/data/Partymodel.js

const commonDetails = {
  description:
    "Elegant and stylish partywear gowns designed for premium occasions. Crafted with luxurious fabrics, sequins, and embroidery to make you stand out.",
  specs: [
    "Fabric – Georgette / Satin / Net (depending on design)",
    "Length – 55 inches approx.",
    "Lining – Soft crepe lining for comfort",
    "Fit – Regular / Flared",
  ],
  shippingTime: "Dispatch time – 5 to 7 working days",
  shippingNote:
    "For bulk or customized orders, production time may extend up to 30–45 working days. Kindly read all product details before ordering.",
  points: [
    "Each gown is made to order and dispatched after complete manufacturing.",
    "Dispatch time can vary based on design complexity and stock availability.",
    "Cancellation is not possible once processing starts.",
    "Tracking details will be shared via email/SMS after dispatch.",
  ],
  care: `Dry clean only. Do not bleach or machine wash. Steam iron on low setting. 
Avoid rough handling of sequin or embroidered areas.`,
  estimatedTime: "Estimated production time – 5 to 10 working days",
  note: `Colors may slightly vary due to lighting/camera settings or screen differences. 
Return requests must include an unboxing video for verification. 
Complaints beyond 30 days from dispatch are not accepted.`,
  finalNote:
    "Please select your size and design carefully. Each product is handcrafted after your order is confirmed.",
};

const Partydesign = [
  {
    id: "MGPR1001",
    image: "/image/party/party1.jpeg",   
    images: [
      "/image/party/party1.jpeg",
      "/image/party/party2.jpeg",
      "/image/party/party3.jpeg",
    ],
    minPrice: 4999,
    maxPrice: 5499,
    materialTitle: "Elegant Partywear Gown",
    ...commonDetails,
  },
  {
    id: "MGPR1002",
    image: "/image/party/party2.jpeg",
    images: [
      "/image/party/party2.jpeg",
      "/image/party/party3.jpeg",
      "/image/party/party4.jpeg",
    ],
    minPrice: 5299,
    maxPrice: 5799,
    materialTitle: "Stylish Sequin Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1003",
    image: "/image/party/party3.jpeg",
    images: [
      "/image/party/party3.jpeg",
      "/image/party/party4.jpeg",
      "/image/party/party5.jpeg",
    ],
    minPrice: 6299,
    maxPrice: 6999,
    materialTitle: "Premium Satin Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1004",
    image: "/image/party/party4.jpeg",
    images: [
      "/image/party/party4.jpeg",
      "/image/party/party5.jpeg",
      "/image/party/party6.jpeg",
    ],
    minPrice: 3999,
    maxPrice: 4599,
    materialTitle: "Designer Partywear Kurti",
    ...commonDetails,
  },
  {
    id: "MGPR1005",
    image: "/image/party/party5.jpeg",
    images: [
      "/image/party/party5.jpeg",
      "/image/party/party6.jpeg",
      "/image/party/party7.jpeg",
    ],
    minPrice: 7499,
    maxPrice: 7999,
    materialTitle: "Velvet Evening Gown",
    ...commonDetails,
  },
  {
    id: "MGPR1006",
    image: "/image/party/party6.jpeg",
    images: [
      "/image/party/party6.jpeg",
      "/image/party/party7.jpeg",
      "/image/party/party8.jpeg",
    ],
    minPrice: 5999,
    maxPrice: 6599,
    materialTitle: "Embroidered Long Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1007",
    image: "/image/party/party7.jpeg",
    images: [
      "/image/party/party7.jpeg",
      "/image/party/party8.jpeg",
      "/image/party/party9.jpeg",
    ],
    minPrice: 8499,
    maxPrice: 8999,
    materialTitle: "Silk Anarkali Party Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1008",
    image: "/image/party/party8.jpeg",
    images: [
      "/image/party/party8.jpeg",
      "/image/party/party9.jpeg",
      "/image/party/party10.jpeg",
    ],
    minPrice: 9299,
    maxPrice: 9799,
    materialTitle: "Trendy Designer Gown",
    ...commonDetails,
  },
  {
    id: "MGPR1009",
    image: "/image/party/party9.jpeg",
    images: [
      "/image/party/party9.jpeg",
      "/image/party/party10.jpeg",
      "/image/party/party11.jpeg",
    ],
    minPrice: 3499,
    maxPrice: 3999,
    materialTitle: "Simple Elegant Party Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1010",
    image: "/image/party/party10.jpeg",
    images: [
      "/image/party/party10.jpeg",
      "/image/party/party11.jpeg",
      "/image/party/party12.jpeg",
    ],
    minPrice: 4299,
    maxPrice: 4799,
    materialTitle: "Floral Net Party Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1011",
    image: "/image/party/party11.jpeg",
    images: [
      "/image/party/party11.jpeg",
      "/image/party/party12.jpeg",
      "/image/party/party1.jpeg",
    ],
    minPrice: 6999,
    maxPrice: 7499,
    materialTitle: "Royal Embroidered Dress",
    ...commonDetails,
  },
  {
    id: "MGPR1012",
    image: "/image/party/party12.jpeg",
    images: [
      "/image/party/party12.jpeg",
      "/image/party/party1.jpeg",
      "/image/party/party2.jpeg",
    ],
    minPrice: 5299,
    maxPrice: 5799,
    materialTitle: "Gorgeous Lace Party Dress",
    ...commonDetails,
  },
];

export default Partydesign;
