const dummyData = [
  {
    orderId: "O12345",
    userId: "U1001",
    order_created_at: "2025-09-16T10:15:00Z",
    order_amount: 500,
    orderItems: [
      { title: "NCERT Book" },
      { title: "DOMS Color Line" },
    ],
    status: "Delivered",
  },
  {
    orderId: "O12346",
    userId: "U1001",
    order_created_at: "2025-09-20T12:30:00Z",
    order_amount: 750,
    orderItems: [
      { title: "NCERT Science" },
      { title: "DOMS Sketch Pen Set" },
    ],
    status: "Fulfilled",
  },
  {
    orderId: "O12347",
    userId: "U1002",
    order_created_at: "2025-09-25T08:45:00Z",
    order_amount: 1200,
    orderItems: [
      { title: "Mathematics Workbook" },
      { title: "Faber-Castell Pencils" },
    ],
    status: "Pickup Awaited",
  },
  {
    orderId: "O12348",
    userId: "U1003",
    order_created_at: "2025-09-28T15:10:00Z",
    order_amount: 950,
    orderItems: [
      { title: "English Grammar Book" },
      { title: "Classmate Notebook" },
    ],
    status: "Delivered",
  },
  {
    orderId: "O12349",
    userId: "U1002",
    order_created_at: "2025-09-30T11:00:00Z",
    order_amount: 650,
    orderItems: [
      { title: "Oxford Dictionary" },
      { title: "Pilot Pen Pack" },
    ],
    status: "Fulfilled",
  },
  {
    orderId: "O12350",
    userId: "U1004",
    order_created_at: "2025-10-01T09:20:00Z",
    order_amount: 1500,
    orderItems: [
      { title: "NCERT Physics" },
      { title: "Geometry Box" },
    ],
    status: "Pickup Awaited",
  },
  {
    orderId: "O12351",
    userId: "U1005",
    order_created_at: "2025-10-02T17:40:00Z",
    order_amount: 2000,
    orderItems: [
      { title: "NCERT Chemistry" },
      { title: "A4 Sheets Pack" },
    ],
    status: "Delivered",
  },
  {
    orderId: "O12352",
    userId: "U1006",
    order_created_at: "2025-10-03T07:55:00Z",
    order_amount: 850,
    orderItems: [
      { title: "Biology Lab Manual" },
      { title: "Camlin Brushes" },
    ],
    status: "Fulfilled",
  },
  {
    orderId: "O12353",
    userId: "U1007",
    order_created_at: "2025-10-04T14:25:00Z",
    order_amount: 1350,
    orderItems: [
      { title: "History Guide" },
      { title: "Map Practice Book" },
    ],
    status: "Pickup Awaited",
  },
  {
    orderId: "O12354",
    userId: "U1008",
    order_created_at: "2025-10-05T16:45:00Z",
    order_amount: 1100,
    orderItems: [
      { title: "Geography Atlas" },
      { title: "Staedtler Highlighters" },
    ],
    status: "Delivered",
  },
];

export default dummyData;
