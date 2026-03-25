import { icons } from "../../../../shared/libs/Icons";

export const dashboardSidebarLinks = [
  {
    groupLabel: "Dashboard",
    links: [
      {
        url: "/admin/dashboard",
        pageTitle: "Overview",
        icon: icons?.dashboard,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "Shipments",
    links: [
      {
        url: "/admin/customers",
        pageTitle: "Customer",
        icon: icons?.addressBook,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/recipients",
        pageTitle: "Recipient",
        icon: icons?.users,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/order-list",
        pageTitle: "All Shipments",
        icon: icons?.order,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/update-tracking-status",
        pageTitle: "Update Status",
        icon: icons?.update,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "PPS Warehouse Management",
    links: [
      {
        url: "/admin/pps/customer",
        pageTitle: "Customer",
        icon: icons?.partners,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/pps/orders",
        pageTitle: "Order List",
        icon: icons?.order,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/pps/inventory",
        pageTitle: "Inventory",
        icon: icons?.warehouse2,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "HPE Warehouse Management",
    links: [
      {
        url: "/admin/hpe",
        pageTitle: "Order Out",
        icon: icons?.order,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Customer Request",
        icon: icons?.users,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Inventory",
        icon: icons?.warehouse2,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Locations",
        icon: icons?.locationSearch,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "History",
        icon: icons?.history,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "Pod",
    links: [
      {
        url: "/admin/pod",
        pageTitle: "Product List",
        icon: icons?.list,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/pod",
        pageTitle: "All shipments",
        icon: icons?.order,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/pod",
        pageTitle: "Events List",
        icon: icons?.users,
        access: ["user", "admin", "super_admin"],
      },

      {
        url: "/admin/pod",
        pageTitle: "Bad Buffers",
        icon: icons?.locationSearch,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Defective Return",
        icon: icons?.history,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Receipts",
        icon: icons?.reader,
        access: ["user", "admin", "super_admin"],
      },
      {
        url: "/admin/hpe",
        pageTitle: "Partners",
        icon: icons?.partners,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "Logs",
    links: [
      {
        url: "/admin/Activity",
        pageTitle: "Activities",
        icon: icons?.page,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "System Tools",
    links: [
      {
        url: "account-settings",
        pageTitle: "Users",
        icon: icons?.partners,
        access: ["admin", "super_admin"],
      },
      {
        url: "/admin/permissions",
        pageTitle: "Roles & Permissions",
        icon: icons?.sheild,
        access: ["admin", "super_admin"],
      },
      {
        url: "/admin/notifications",
        pageTitle: "Notifications",
        icon: icons?.bell,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
  {
    groupLabel: "Helps",
    links: [
      {
        url: "/admin/help",
        pageTitle: "Help Center",
        icon: icons?.help,
        access: ["admin", "super_admin"],
      },
      {
        url: "/admin/contact",
        pageTitle: "Report Bugs",
        icon: icons?.email,
        access: ["user", "admin", "super_admin"],
      },
    ],
  },
];

// {
//   mainLabel: 'Loan',
//   icon: icons?.coins,
//   access: ['user', 'admin', 'super_admin'],

//   subLinks: [
//     {
//       url: '/added-product',
//       pageTitle: 'Inventory',
//       icon: icons?.bufferIn,
//       access: ['user', 'admin', 'super_admin'],
//     },
//     {
//       url: '/order-out',
//       pageTitle: 'Order Out',
//       icon: icons?.orderOut,
//       access: ['user', 'admin', 'super_admin'],
//     },
//     {
//       url: '/part-list',
//       pageTitle: 'Part List',
//       icon: icons?.partsList,
//       access: ['user', 'admin', 'super_admin'],
//     },
//     // {
//     //   url: "/inventory",
//     //   pageTitle: "Inventory",
//     //   icon: icons?.inventory,
//     // },
//     {
//       url: '/warehouse',
//       pageTitle: 'Warehouse',
//       icon: icons?.warehouse,
//       access: ['user', 'admin', 'super_admin'],
//     },
//   ],
// },

// {
//   mainLabel: "POD",
//   icon: icons?.podMain,
//   access: ["user", "admin", "super_admin"],

//   subLinks: [
//     {
//       url: "/dashboard/change-password",
//       pageTitle: "POD",
//       icon: icons?.pod,
//       access: ["user", "admin", "super_admin"],
//     },
//     {
//       url: "/dashboard/customers",
//       pageTitle: "Event List",
//       icon: icons?.event,
//       access: ["user", "admin", "super_admin"],
//     },
//     {
//       url: "/products-list",
//       pageTitle: "Product List",
//       icon: icons?.partsList,
//       access: ["user", "admin", "super_admin"],
//     },
//   ],
// },
