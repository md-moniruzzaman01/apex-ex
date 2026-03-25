export const headerData = [
  "#",
  "Date",
  "Part Number",
  "Qty",
  "Mode",
  "Partner Name",
  "Follow Tag No.",
  "Remarks",
];
export const headerDataForBufferIn = [
  "#",
  "S/N",
  "Date",
  "Sales Order",
  "SMS Remark",
  "Part Number",
  "Partner",
  "Qty",
  "SAP PO Number",
  "Status",
];

export const itemData = [
  {
    order_id: "123",
    date_created: "2023-12-12",
    date_updated: "2023-12-12",
    customer_name: "John Doe",
    product_name: "Monitor",
    product_type: "Electronics",
    product_description: "No display",
    status: "No Assign",
  },
  {
    order_id: "124",
    date_created: "2023-12-13",
    date_updated: "2023-12-13",
    customer_name: "Jane Doe",
    product_name: "Keyboard",
    product_type: "Accessories",
    product_description: "Wireless",
    status: "Assigned",
  },
];
export const itemDataForBufferIn = [
  {
    order_id: "123",
    date_created: "2023-12-12",
    date_updated: "2023-12-12",
    customer_name: "John Doe",
    product_name: "Monitor",
    product_type: "Electronics",
    product_description: "No display",
    product_description2: "Wireless",

    status: "No Assign",
    status2: "No Assign",
  },
  {
    order_id: "124",
    date_created: "2023-12-13",
    date_updated: "2023-12-13",
    customer_name: "Jane Doe",
    product_name: "Keyboard",
    product_type: "Accessories",
    product_description: "Wireless",
    product_description2: "Wireless",
    status: "Assigned",
    status2: "Assigned",
  },
];
