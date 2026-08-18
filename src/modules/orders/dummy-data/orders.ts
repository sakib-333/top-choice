/*──1. Types───────────────────────*/
export type DummyOrder = {
  userId: string;
  orderNumber: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }[];
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  orderStatus:
    | "pending"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    postalCode?: string;
  };
  paymentMethod: "cash_on_delivery" | "card" | "mobile_banking";
  createdAt: number;
  updatedAt: number;
};

/*──2. Dummy Order Data───────────────────────*/
export const dummyOrders: DummyOrder[] = [
  {
    userId: "user_001",
    orderNumber: "TCO-2026-1001",
    items: [
      {
        productId: "product_001",
        name: "Premium Cotton Shirt",
        price: 1850,
        quantity: 2,
      },
      {
        productId: "product_002",
        name: "Slim Fit Denim Jeans",
        price: 3200,
        quantity: 1,
      },
    ],
    totalAmount: 6900,
    paymentStatus: "paid",
    orderStatus: "delivered",
    shippingAddress: {
      fullName: "Sakib Ahmed",
      phone: "+8801712345678",
      addressLine: "House 24, Road 8",
      city: "Dhaka",
      postalCode: "1209",
    },
    paymentMethod: "card",
    createdAt: new Date("2026-08-10T10:30:00").getTime(),
    updatedAt: new Date("2026-08-13T15:45:00").getTime(),
  },
  {
    userId: "user_001",
    orderNumber: "TCO-2026-1002",
    items: [
      {
        productId: "product_003",
        name: "Wireless Bluetooth Headphones",
        price: 4500,
        quantity: 1,
      },
    ],
    totalAmount: 4500,
    paymentStatus: "pending",
    orderStatus: "processing",
    shippingAddress: {
      fullName: "Sakib Ahmed",
      phone: "+8801712345678",
      addressLine: "House 24, Road 8",
      city: "Dhaka",
      postalCode: "1209",
    },
    paymentMethod: "cash_on_delivery",
    createdAt: new Date("2026-08-15T18:15:00").getTime(),
    updatedAt: new Date("2026-08-16T09:10:00").getTime(),
  },
  {
    userId: "user_001",
    orderNumber: "TCO-2026-1003",
    items: [
      {
        productId: "product_004",
        name: "Leather Travel Backpack",
        price: 5600,
        quantity: 1,
      },
      {
        productId: "product_005",
        name: "Stainless Steel Water Bottle",
        price: 950,
        quantity: 2,
      },
    ],
    totalAmount: 7500,
    paymentStatus: "paid",
    orderStatus: "shipped",
    shippingAddress: {
      fullName: "Nadia Rahman",
      phone: "+8801811122233",
      addressLine: "Block C, Bashundhara R/A",
      city: "Dhaka",
      postalCode: "1229",
    },
    paymentMethod: "mobile_banking",
    createdAt: new Date("2026-08-12T12:05:00").getTime(),
    updatedAt: new Date("2026-08-14T20:20:00").getTime(),
  },
  {
    userId: "user_001",
    orderNumber: "TCO-2026-1004",
    items: [
      {
        productId: "product_006",
        name: "Running Sneakers",
        price: 3900,
        quantity: 1,
      },
    ],
    totalAmount: 3900,
    paymentStatus: "failed",
    orderStatus: "cancelled",
    shippingAddress: {
      fullName: "Sakib Ahmed",
      phone: "+8801712345678",
      addressLine: "House 24, Road 8",
      city: "Dhaka",
      postalCode: "1209",
    },
    paymentMethod: "card",
    createdAt: new Date("2026-08-07T16:40:00").getTime(),
    updatedAt: new Date("2026-08-07T17:05:00").getTime(),
  },
  {
    userId: "user_001",
    orderNumber: "TCO-2026-1005",
    items: [
      {
        productId: "product_007",
        name: "Ceramic Dinner Set",
        price: 2750,
        quantity: 1,
      },
      {
        productId: "product_008",
        name: "KitcOhen Storage Jar",
        price: 450,
        quantity: 3,
      },
    ],
    totalAmount: 4100,
    paymentStatus: "refunded",
    orderStatus: "confirmed",
    shippingAddress: {
      fullName: "Farhan Karim",
      phone: "+8801912349876",
      addressLine: "Sector 7, Uttara",
      city: "Dhaka",
      postalCode: "1230",
    },
    paymentMethod: "mobile_banking",
    createdAt: new Date("2026-08-03T09:00:00").getTime(),
    updatedAt: new Date("2026-08-05T11:25:00").getTime(),
  },
];
