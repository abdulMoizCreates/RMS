export type OrderStatus =
  | "placed"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled";

export type PaymentStatus = "paid" | "unpaid";
export type OrderType = "dine_in" | "takeaway";
export type TableStatus = "available" | "occupied" | "inactive";
export type MemberRole = "Owner" | "Manager" | "Cashier" | "Waiter" | "Kitchen";
export type MemberStatus = "Active" | "Invited" | "Inactive";

export const demoRestaurant = {
  name: "Demo Kitchen",
  phone: "+92 42 3577 0142",
  email: "hello@demokitchen.pk",
  address: "12-C, MM Alam Road, Gulberg III, Lahore",
  currency: "PKR",
  timezone: "Asia/Karachi",
  hours: "11:00 AM – 11:00 PM",
  isOpen: true,
};

const numberFormatter = new Intl.NumberFormat("en-US");

export function formatPkr(value: number) {
  return `Rs ${numberFormatter.format(value)}`;
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  placed: "Placed",
  preparing: "Preparing",
  ready: "Ready",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const orderTypeLabels: Record<OrderType, string> = {
  dine_in: "Dine-in",
  takeaway: "Takeaway",
};

export const tableStatusLabels: Record<TableStatus, string> = {
  available: "Available",
  occupied: "Occupied",
  inactive: "Inactive",
};

export type DemoOrder = {
  id: string;
  number: string;
  customer: string;
  type: OrderType;
  table: string | null;
  items: number;
  total: number;
  payment: PaymentStatus;
  status: OrderStatus;
  time: string;
};

export const demoOrders: DemoOrder[] = [
  {
    id: "1058",
    number: "#1058",
    customer: "Ayesha Khan",
    type: "dine_in",
    table: "T4",
    items: 3,
    total: 2850,
    payment: "paid",
    status: "preparing",
    time: "8:38 PM",
  },
  {
    id: "1057",
    number: "#1057",
    customer: "Bilal Ahmed",
    type: "takeaway",
    table: null,
    items: 2,
    total: 1450,
    payment: "unpaid",
    status: "placed",
    time: "8:32 PM",
  },
  {
    id: "1056",
    number: "#1056",
    customer: "Sara Malik",
    type: "dine_in",
    table: "T7",
    items: 4,
    total: 3920,
    payment: "paid",
    status: "ready",
    time: "8:21 PM",
  },
  {
    id: "1055",
    number: "#1055",
    customer: "Hamza Iqbal",
    type: "dine_in",
    table: "T2",
    items: 2,
    total: 1750,
    payment: "paid",
    status: "completed",
    time: "8:05 PM",
  },
  {
    id: "1054",
    number: "#1054",
    customer: "Fatima Noor",
    type: "takeaway",
    table: null,
    items: 1,
    total: 680,
    payment: "paid",
    status: "completed",
    time: "7:58 PM",
  },
  {
    id: "1053",
    number: "#1053",
    customer: "Usman Tariq",
    type: "dine_in",
    table: "T9",
    items: 5,
    total: 5240,
    payment: "paid",
    status: "preparing",
    time: "7:46 PM",
  },
  {
    id: "1052",
    number: "#1052",
    customer: "Zainab Raza",
    type: "dine_in",
    table: "T5",
    items: 3,
    total: 2360,
    payment: "paid",
    status: "ready",
    time: "7:39 PM",
  },
  {
    id: "1051",
    number: "#1051",
    customer: "Ali Hassan",
    type: "takeaway",
    table: null,
    items: 2,
    total: 1290,
    payment: "unpaid",
    status: "cancelled",
    time: "7:25 PM",
  },
  {
    id: "1050",
    number: "#1050",
    customer: "Maria Shah",
    type: "dine_in",
    table: "T1",
    items: 2,
    total: 1980,
    payment: "paid",
    status: "completed",
    time: "7:12 PM",
  },
  {
    id: "1049",
    number: "#1049",
    customer: "Danish Ahmed",
    type: "takeaway",
    table: null,
    items: 3,
    total: 2140,
    payment: "paid",
    status: "completed",
    time: "6:55 PM",
  },
  {
    id: "1048",
    number: "#1048",
    customer: "Hira Nadeem",
    type: "dine_in",
    table: "T10",
    items: 4,
    total: 3180,
    payment: "paid",
    status: "completed",
    time: "6:40 PM",
  },
  {
    id: "1047",
    number: "#1047",
    customer: "Omar Farooq",
    type: "takeaway",
    table: null,
    items: 1,
    total: 850,
    payment: "unpaid",
    status: "placed",
    time: "6:28 PM",
  },
];

export type DemoMenuCategory =
  | "Starters"
  | "Mains"
  | "Breads & Rice"
  | "Desserts"
  | "Drinks";

export const demoMenuCategories: DemoMenuCategory[] = [
  "Starters",
  "Mains",
  "Breads & Rice",
  "Desserts",
  "Drinks",
];

export type DemoMenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: DemoMenuCategory;
  available: boolean;
};

export const demoMenuItems: DemoMenuItem[] = [
  {
    id: "m1",
    name: "Chicken Samosa (2 pcs)",
    description: "Crisp pastry, spiced chicken, mint chutney",
    price: 320,
    category: "Starters",
    available: true,
  },
  {
    id: "m2",
    name: "Loaded Fries",
    description: "Masala fries, cheese, spring onion",
    price: 480,
    category: "Starters",
    available: true,
  },
  {
    id: "m3",
    name: "Seekh Kebab Platter",
    description: "Four kebabs, salad, raita",
    price: 890,
    category: "Starters",
    available: true,
  },
  {
    id: "m4",
    name: "Hummus & Pita",
    description: "Chickpea hummus, olive oil, warm pita",
    price: 620,
    category: "Starters",
    available: true,
  },
  {
    id: "m5",
    name: "Chicken Karahi (Half)",
    description: "Tomato, green chilli, ginger",
    price: 1850,
    category: "Mains",
    available: true,
  },
  {
    id: "m6",
    name: "Beef Nihari",
    description: "Slow-cooked beef, nihari masala, lemon",
    price: 1650,
    category: "Mains",
    available: true,
  },
  {
    id: "m7",
    name: "Butter Chicken",
    description: "Creamy tomato gravy, smoked chicken",
    price: 1750,
    category: "Mains",
    available: true,
  },
  {
    id: "m8",
    name: "Grilled Chicken Steak",
    description: "Herb butter, seasonal vegetables",
    price: 1950,
    category: "Mains",
    available: false,
  },
  {
    id: "m9",
    name: "Daal Makhani",
    description: "Black lentils, butter, cream",
    price: 850,
    category: "Mains",
    available: true,
  },
  {
    id: "m10",
    name: "Vegetable Biryani",
    description: "Basmati rice, mixed vegetables, raita",
    price: 950,
    category: "Mains",
    available: true,
  },
  {
    id: "m11",
    name: "Garlic Naan",
    description: "Tandoor naan, garlic butter, coriander",
    price: 180,
    category: "Breads & Rice",
    available: true,
  },
  {
    id: "m12",
    name: "Tandoori Roti",
    description: "Whole wheat, baked in the tandoor",
    price: 80,
    category: "Breads & Rice",
    available: true,
  },
  {
    id: "m13",
    name: "Chicken Biryani",
    description: "Basmati rice, chicken, raita",
    price: 1150,
    category: "Breads & Rice",
    available: true,
  },
  {
    id: "m14",
    name: "Steamed Rice",
    description: "Basmati rice, cumin butter",
    price: 300,
    category: "Breads & Rice",
    available: true,
  },
  {
    id: "m15",
    name: "Gulab Jamun (2 pcs)",
    description: "Warm syrup, cardamom",
    price: 280,
    category: "Desserts",
    available: true,
  },
  {
    id: "m16",
    name: "Kheer",
    description: "Rice pudding, pistachio, rose",
    price: 320,
    category: "Desserts",
    available: true,
  },
  {
    id: "m17",
    name: "Chocolate Lava Cake",
    description: "Dark chocolate centre, vanilla cream",
    price: 550,
    category: "Desserts",
    available: false,
  },
  {
    id: "m18",
    name: "Mint Margarita",
    description: "Mint, lemon, iced soda",
    price: 350,
    category: "Drinks",
    available: true,
  },
  {
    id: "m19",
    name: "Fresh Lime",
    description: "Lime, soda, sugar or salt",
    price: 280,
    category: "Drinks",
    available: true,
  },
  {
    id: "m20",
    name: "Soft Drink",
    description: "Chilled can, 330 ml",
    price: 150,
    category: "Drinks",
    available: true,
  },
  {
    id: "m21",
    name: "Masala Chai",
    description: "Black tea, milk, cardamom",
    price: 180,
    category: "Drinks",
    available: true,
  },
];

export type DemoTable = {
  id: string;
  label: string;
  capacity: number;
  status: TableStatus;
  orderNumber?: string;
  occupiedSince?: string;
};

export const demoTables: DemoTable[] = [
  { id: "t1", label: "T1", capacity: 2, status: "available" },
  {
    id: "t2",
    label: "T2",
    capacity: 4,
    status: "occupied",
    orderNumber: "#1055",
    occupiedSince: "7:48 PM",
  },
  { id: "t3", label: "T3", capacity: 2, status: "available" },
  {
    id: "t4",
    label: "T4",
    capacity: 4,
    status: "occupied",
    orderNumber: "#1058",
    occupiedSince: "8:22 PM",
  },
  {
    id: "t5",
    label: "T5",
    capacity: 4,
    status: "occupied",
    orderNumber: "#1052",
    occupiedSince: "7:31 PM",
  },
  { id: "t6", label: "T6", capacity: 2, status: "available" },
  {
    id: "t7",
    label: "T7",
    capacity: 6,
    status: "occupied",
    orderNumber: "#1056",
    occupiedSince: "8:04 PM",
  },
  { id: "t8", label: "T8", capacity: 4, status: "available" },
  {
    id: "t9",
    label: "T9",
    capacity: 6,
    status: "occupied",
    orderNumber: "#1053",
    occupiedSince: "7:40 PM",
  },
  { id: "t10", label: "T10", capacity: 4, status: "available" },
  { id: "t11", label: "T11", capacity: 2, status: "available" },
  { id: "t12", label: "T12", capacity: 4, status: "inactive" },
];

export type DemoMember = {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  status: MemberStatus;
  joined: string;
};

export const demoStaff: DemoMember[] = [
  {
    id: "s1",
    name: "Ahmed Raza",
    email: "owner@demokitchen.pk",
    role: "Owner",
    status: "Active",
    joined: "Jan 12, 2026",
  },
  {
    id: "s2",
    name: "Ayesha Siddiqui",
    email: "ayesha@demokitchen.pk",
    role: "Manager",
    status: "Active",
    joined: "Feb 3, 2026",
  },
  {
    id: "s3",
    name: "Bilal Ahmed",
    email: "bilal@demokitchen.pk",
    role: "Cashier",
    status: "Active",
    joined: "Mar 18, 2026",
  },
  {
    id: "s4",
    name: "Sana Yousuf",
    email: "sana@demokitchen.pk",
    role: "Waiter",
    status: "Active",
    joined: "Apr 6, 2026",
  },
  {
    id: "s5",
    name: "Imran Qureshi",
    email: "imran@demokitchen.pk",
    role: "Kitchen",
    status: "Active",
    joined: "Apr 22, 2026",
  },
  {
    id: "s6",
    name: "Hira Nadeem",
    email: "hira@demokitchen.pk",
    role: "Waiter",
    status: "Invited",
    joined: "Invite sent Jul 2, 2026",
  },
];

export const demoDashboard = {
  paidSales: 71450,
  orderValue: 84200,
  orders: 36,
  tablesOccupied: 5,
  tablesTotal: 12,
  avgOrderValue: 2339,
  statusCounts: {
    placed: 4,
    preparing: 3,
    ready: 2,
    completed: 24,
    cancelled: 3,
  },
  hourlySales: [
    { label: "11a", value: 4100 },
    { label: "12p", value: 6800 },
    { label: "2p", value: 8200 },
    { label: "4p", value: 7400 },
    { label: "6p", value: 11600 },
    { label: "7p", value: 14200 },
    { label: "8p", value: 15900 },
    { label: "9p", value: 10400 },
    { label: "10p", value: 5600 },
  ],
  categorySales: [
    { label: "Mains", share: 48 },
    { label: "Starters", share: 18 },
    { label: "Breads & Rice", share: 14 },
    { label: "Drinks", share: 12 },
    { label: "Desserts", share: 8 },
  ],
  kitchenQueue: 9,
};

export type ReportRange = "today" | "week" | "month";

export type DemoReport = {
  label: string;
  periodLabel: string;
  orderValue: number;
  paidCash: number;
  unpaid: number;
  orders: number;
  avgOrderValue: number;
  seriesLabel: string;
  series: { label: string; value: number }[];
  orderTypes: { label: string; orders: number; share: number }[];
  breakdownTitle: string;
  breakdown: { label: string; orders: number; orderValue: number; paid: number }[];
};

export const demoReports: Record<ReportRange, DemoReport> = {
  today: {
    label: "Today",
    periodLabel: "Today so far · sample data",
    orderValue: 84200,
    paidCash: 71450,
    unpaid: 12750,
    orders: 36,
    avgOrderValue: 2339,
    seriesLabel: "Sales by hour",
    series: demoDashboard.hourlySales,
    orderTypes: [
      { label: "Dine-in", orders: 21, share: 58 },
      { label: "Takeaway", orders: 15, share: 42 },
    ],
    breakdownTitle: "Hourly summary",
    breakdown: [
      { label: "11a – 1p", orders: 6, orderValue: 10900, paid: 9200 },
      { label: "1p – 3p", orders: 5, orderValue: 8200, paid: 7000 },
      { label: "3p – 5p", orders: 7, orderValue: 7400, paid: 6400 },
      { label: "5p – 7p", orders: 6, orderValue: 11600, paid: 9800 },
      { label: "7p – 9p", orders: 8, orderValue: 30100, paid: 25600 },
      { label: "9p – 11p", orders: 4, orderValue: 16000, paid: 13450 },
    ],
  },
  week: {
    label: "Last 7 days",
    periodLabel: "Last 7 days · sample data",
    orderValue: 513000,
    paidCash: 438900,
    unpaid: 74100,
    orders: 218,
    avgOrderValue: 2353,
    seriesLabel: "Sales by day",
    series: [
      { label: "Mon", value: 62000 },
      { label: "Tue", value: 71000 },
      { label: "Wed", value: 58000 },
      { label: "Thu", value: 79000 },
      { label: "Fri", value: 84000 },
      { label: "Sat", value: 96000 },
      { label: "Sun", value: 63000 },
    ],
    orderTypes: [
      { label: "Dine-in", orders: 124, share: 57 },
      { label: "Takeaway", orders: 94, share: 43 },
    ],
    breakdownTitle: "Daily summary",
    breakdown: [
      { label: "Mon", orders: 26, orderValue: 62000, paid: 53100 },
      { label: "Tue", orders: 31, orderValue: 71000, paid: 60800 },
      { label: "Wed", orders: 24, orderValue: 58000, paid: 49700 },
      { label: "Thu", orders: 33, orderValue: 79000, paid: 67600 },
      { label: "Fri", orders: 35, orderValue: 84000, paid: 71900 },
      { label: "Sat", orders: 41, orderValue: 96000, paid: 82200 },
      { label: "Sun", orders: 28, orderValue: 63000, paid: 53600 },
    ],
  },
  month: {
    label: "Last 30 days",
    periodLabel: "Last 30 days · sample data",
    orderValue: 2146500,
    paidCash: 1872300,
    unpaid: 274200,
    orders: 912,
    avgOrderValue: 2354,
    seriesLabel: "Sales by week",
    series: [
      { label: "W1", value: 498000 },
      { label: "W2", value: 536500 },
      { label: "W3", value: 549000 },
      { label: "W4", value: 563000 },
    ],
    orderTypes: [
      { label: "Dine-in", orders: 519, share: 57 },
      { label: "Takeaway", orders: 393, share: 43 },
    ],
    breakdownTitle: "Weekly summary",
    breakdown: [
      { label: "Week 1", orders: 208, orderValue: 498000, paid: 431200 },
      { label: "Week 2", orders: 224, orderValue: 536500, paid: 468900 },
      { label: "Week 3", orders: 231, orderValue: 549000, paid: 480100 },
      { label: "Week 4", orders: 249, orderValue: 563000, paid: 492100 },
    ],
  },
};
