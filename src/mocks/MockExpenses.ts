export type ExpenseRecord = {
  id: number;
  create_at: string;
  name: string;
  amount: number;
  category: string;
  date: string;
};

const MockExpenses: ExpenseRecord[] = [
  {
    id: 1,
    create_at: "2026-12-09T04:30:00.000Z",
    name: "Monthly Internet Fiber Subscription",
    amount: -1450,
    category: "Utilities",
    date: "2026-12-09",
  },
  {
    id: 2,
    create_at: "2026-12-08T09:00:00.000Z",
    name: "Frontend Freelance Project Deposit",
    amount: 25000,
    category: "Income",
    date: "2026-12-08",
  },
  {
    id: 3,
    create_at: "2026-12-08T11:15:00.000Z",
    name: "Lunch with teammate at local cafe",
    amount: -620,
    category: "Food",
    date: "2026-12-08",
  },
  {
    id: 4,
    create_at: "2026-12-06T14:20:00.000Z",
    name: "Monthly Salary - November",
    amount: 55000,
    category: "Salary",
    date: "2026-12-06",
  },
  {
    id: 5,
    create_at: "2026-12-05T08:00:00.000Z",
    name: "Notebook & Gel Pens",
    amount: -250,
    category: "Stationery",
    date: "2026-12-04",
  },
  {
    id: 6,
    create_at: "2026-12-04T16:45:00.000Z",
    name: "Bug Fix Consultation",
    amount: 4500,
    category: "Freelance",
    date: "2026-12-04",
  },
  {
    id: 7,
    create_at: "2026-12-03T10:10:00.000Z",
    name: "Groceries & Fresh Vegetables",
    amount: -1850,
    category: "Food",
    date: "2026-12-03",
  },
  {
    id: 8,
    create_at: "2026-12-02T12:00:00.000Z",
    name: "WordPress Theme Customization",
    amount: 12000,
    category: "Freelance",
    date: "2026-12-02",
  },
  {
    id: 9,
    create_at: "2026-12-01T18:30:00.000Z",
    name: "Electricity & Water Bill",
    amount: -2100,
    category: "Utilities",
    date: "2026-12-01",
  },
  {
    id: 10,
    create_at: "2026-11-30T15:00:00.000Z",
    name: "Cashback & Bank Interest",
    amount: 850,
    category: "Income",
    date: "2026-11-30",
  },
];

export default MockExpenses;
