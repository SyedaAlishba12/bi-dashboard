import type { DashboardData } from '../types';

export const mockDashboardData: DashboardData = {
    "kpis": {
    "totalRevenue": 2456789,
    "totalCustomers": 15234,
    "totalOrders": 8967,
    "monthlyGrowth": 12.5,
    "conversionRate": 3.2,
    "avgOrderValue": 274,
    "activeUsers": 8432,
    "churnRate": 2.1
  },
  "revenueData": [
    { "month": "Jan", "revenue": 185000, "target": 180000, "expenses": 120000 },
    { "month": "Feb", "revenue": 198000, "target": 190000, "expenses": 125000 },
    { "month": "Mar", "revenue": 215000, "target": 200000, "expenses": 130000 },
    { "month": "Apr", "revenue": 232000, "target": 220000, "expenses": 128000 },
    { "month": "May", "revenue": 248000, "target": 240000, "expenses": 135000 },
    { "month": "Jun", "revenue": 267000, "target": 260000, "expenses": 140000 },
    { "month": "Jul", "revenue": 285000, "target": 275000, "expenses": 142000 },
    { "month": "Aug", "revenue": 298000, "target": 290000, "expenses": 148000 },
    { "month": "Sep", "revenue": 310000, "target": 305000, "expenses": 150000 },
    { "month": "Oct", "revenue": 325000, "target": 320000, "expenses": 155000 },
    { "month": "Nov", "revenue": 342000, "target": 335000, "expenses": 158000 },
    { "month": "Dec", "revenue": 368000, "target": 350000, "expenses": 165000 }
  ],
  "salesData": [
    { "month": "Jan", "online": 95000, "offline": 85000, "total": 180000 },
    { "month": "Feb", "online": 102000, "offline": 88000, "total": 190000 },
    { "month": "Mar", "online": 118000, "offline": 92000, "total": 210000 },
    { "month": "Apr", "online": 130000, "offline": 95000, "total": 225000 },
    { "month": "May", "online": 142000, "offline": 98000, "total": 240000 },
    { "month": "Jun", "online": 155000, "offline": 102000, "total": 257000 },
    { "month": "Jul", "online": 165000, "offline": 108000, "total": 273000 },
    { "month": "Aug", "online": 172000, "offline": 112000, "total": 284000 },
    { "month": "Sep", "online": 180000, "offline": 115000, "total": 295000 },
    { "month": "Oct", "online": 192000, "offline": 118000, "total": 310000 },
    { "month": "Nov", "online": 205000, "offline": 122000, "total": 327000 },
    { "month": "Dec", "online": 225000, "offline": 128000, "total": 353000 }
  ],
  "customerGrowth": [
    { "month": "Jan", "newCustomers": 420, "returningCustomers": 1200, "totalCustomers": 12400 },
    { "month": "Feb", "newCustomers": 480, "returningCustomers": 1250, "totalCustomers": 12880 },
    { "month": "Mar", "newCustomers": 550, "returningCustomers": 1320, "totalCustomers": 13430 },
    { "month": "Apr", "newCustomers": 620, "returningCustomers": 1380, "totalCustomers": 14050 },
    { "month": "May", "newCustomers": 580, "returningCustomers": 1450, "totalCustomers": 14630 },
    { "month": "Jun", "newCustomers": 700, "returningCustomers": 1520, "totalCustomers": 15330 },
    { "month": "Jul", "newCustomers": 750, "returningCustomers": 1580, "totalCustomers": 16080 },
    { "month": "Aug", "newCustomers": 820, "returningCustomers": 1640, "totalCustomers": 16900 },
    { "month": "Sep", "newCustomers": 880, "returningCustomers": 1700, "totalCustomers": 17780 },
    { "month": "Oct", "newCustomers": 920, "returningCustomers": 1780, "totalCustomers": 18700 },
    { "month": "Nov", "newCustomers": 1000, "returningCustomers": 1850, "totalCustomers": 19700 },
    { "month": "Dec", "newCustomers": 1100, "returningCustomers": 1950, "totalCustomers": 20800 }
  ],
  "categoryData": [
    { "name": "Electronics", "value": 35, "color": "#3b82f6" },
    { "name": "Clothing", "value": 25, "color": "#10b981" },
    { "name": "Food & Beverage", "value": 18, "color": "#f59e0b" },
    { "name": "Books & Media", "value": 12, "color": "#ef4444" },
    { "name": "Home & Garden", "value": 6, "color": "#8b5cf6" },
    { "name": "Others", "value": 4, "color": "#6b7280" }
  ],
  "customers": [
    { "id": 1, "name": "Acme Corporation", "email": "contact@acme.com", "revenue": 450000, "orders": 234, "status": "Active", "region": "North America", "joinDate": "2023-01-15", "lastOrder": "2024-12-20" },
    { "id": 2, "name": "TechStart Inc", "email": "info@techstart.io", "revenue": 380000, "orders": 189, "status": "Active", "region": "Europe", "joinDate": "2023-03-22", "lastOrder": "2024-12-18" },
    { "id": 3, "name": "Global Solutions Ltd", "email": "sales@globalsol.com", "revenue": 520000, "orders": 312, "status": "Active", "region": "Asia", "joinDate": "2022-11-05", "lastOrder": "2024-12-22" },
    { "id": 4, "name": "Digital Dynamics", "email": "hello@digitaldyn.com", "revenue": 275000, "orders": 145, "status": "Pending", "region": "North America", "joinDate": "2024-06-10", "lastOrder": "2024-11-30" },
    { "id": 5, "name": "Innovate Labs", "email": "support@innovatelabs.com", "revenue": 198000, "orders": 98, "status": "Active", "region": "Europe", "joinDate": "2024-01-20", "lastOrder": "2024-12-15" },
    { "id": 6, "name": "Apex Industries", "email": "sales@apexind.com", "revenue": 615000, "orders": 378, "status": "Active", "region": "North America", "joinDate": "2022-08-12", "lastOrder": "2024-12-21" },
    { "id": 7, "name": "CloudNine Services", "email": "info@cloudnine.com", "revenue": 142000, "orders": 67, "status": "Inactive", "region": "Asia", "joinDate": "2023-07-28", "lastOrder": "2024-08-15" },
    { "id": 8, "name": "Future Vision Co", "email": "contact@futurevis.com", "revenue": 328000, "orders": 201, "status": "Active", "region": "South America", "joinDate": "2023-04-14", "lastOrder": "2024-12-19" },
    { "id": 9, "name": "Quantum Enterprises", "email": "sales@quantum-ent.com", "revenue": 485000, "orders": 289, "status": "Active", "region": "Europe", "joinDate": "2022-05-30", "lastOrder": "2024-12-17" },
    { "id": 10, "name": "Summit Corp", "email": "hello@summitcorp.com", "revenue": 95000, "orders": 42, "status": "Churned", "region": "Africa", "joinDate": "2023-09-01", "lastOrder": "2024-06-20" },
    { "id": 11, "name": "Meridian Group", "email": "info@meridian.com", "revenue": 560000, "orders": 345, "status": "Active", "region": "North America", "joinDate": "2022-02-18", "lastOrder": "2024-12-23" },
    { "id": 12, "name": "NovaTech Solutions", "email": "support@novatech.com", "revenue": 210000, "orders": 112, "status": "Active", "region": "Asia", "joinDate": "2024-02-25", "lastOrder": "2024-12-10" },
    { "id": 13, "name": "Pinnacle Systems", "email": "sales@pinnaclesys.com", "revenue": 175000, "orders": 88, "status": "Pending", "region": "Europe", "joinDate": "2024-08-12", "lastOrder": "2024-11-28" },
    { "id": 14, "name": "Horizon Trading", "email": "contact@horizontrade.com", "revenue": 340000, "orders": 215, "status": "Active", "region": "South America", "joinDate": "2023-06-07", "lastOrder": "2024-12-14" },
    { "id": 15, "name": "Atlas Holdings", "email": "info@atlashold.com", "revenue": 720000, "orders": 421, "status": "Active", "region": "North America", "joinDate": "2021-12-01", "lastOrder": "2024-12-22" },
    { "id": 16, "name": "EcoGreen Solutions", "email": "hello@ecogreen.com", "revenue": 88000, "orders": 35, "status": "Inactive", "region": "Africa", "joinDate": "2024-03-15", "lastOrder": "2024-09-10" },
    { "id": 17, "name": "DataFlow Systems", "email": "sales@dataflow.io", "revenue": 425000, "orders": 267, "status": "Active", "region": "Europe", "joinDate": "2022-10-20", "lastOrder": "2024-12-21" },
    { "id": 18, "name": "Swift Logistics", "email": "info@swiftlog.com", "revenue": 295000, "orders": 178, "status": "Active", "region": "Asia", "joinDate": "2023-08-30", "lastOrder": "2024-12-16" },
    { "id": 19, "name": "CoreTech Industries", "email": "contact@coretech.com", "revenue": 580000, "orders": 356, "status": "Active", "region": "North America", "joinDate": "2022-04-11", "lastOrder": "2024-12-20" },
    { "id": 20, "name": "Bright Minds Academy", "email": "hello@brightminds.com", "revenue": 125000, "orders": 72, "status": "Pending", "region": "South America", "joinDate": "2024-07-05", "lastOrder": "2024-12-01" }
  ]
};