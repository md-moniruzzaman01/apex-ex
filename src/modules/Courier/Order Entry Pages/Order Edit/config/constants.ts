export const senderInitialData = {
  accountNo: "",
  name: "",
  email: "",
  phone: "",
  address: "",
  zipCode: "",
  city: "",
  country: "",
};

export const sendersInputs = [
  { name: "accountNo", label: "Account Number", required: true, type: "text" },
  { name: "name", label: "Recipient's Name", required: true, type: "text" },
  { name: "email", label: "Email", required: true, type: "text" },
  { name: "phone", label: "Phone", required: true, type: "text" },
  { name: "address", label: "Address", required: true, type: "text" },
  { name: "zipCode", label: "Zip Code", required: true, type: "text" },
  { name: "city", label: "City", required: true, type: "text" },
  { name: "country", label: "Country", required: true, type: "text" },
];

export const originInitialData = {
  hwab: "",
  origin: "",
  destinationCityCode: "",
};

export const originInputs = [
  { name: "hwab", label: "HWAB", required: true, type: "text" },
  { name: "origin", label: "Origin", required: true, type: "text" },
  {
    name: "destinationCityCode",
    label: "Destination City Code",
    required: true,
    type: "text",
  },
];

export const recipientInitialData = {
  accountNo: "",
  recipientName: "",
  email: "",
  phone: "",
  address: "",
  dept: "",
  city: "",
  country: "",
  state: "",
  zipCode: "",
};

export const recipientInputs = [
  { name: "accountNo", label: "Account Number", required: true, type: "text" },
  {
    name: "recipientName",
    label: "Recipient Name",
    required: true,
    type: "text",
  },
  { name: "email", label: "Email", required: true, type: "text" },
  { name: "phone", label: "Phone", required: true, type: "text" },
  { name: "address", label: "Address", required: true, type: "text" },
  { name: "dept", label: "Dept", required: true, type: "text" },
  { name: "city", label: "City", required: true, type: "text" },
  { name: "country", label: "Country", required: true, type: "text" },
  { name: "state", label: "State", required: true, type: "text" },
  { name: "zipCode", label: "Zip Code", required: true, type: "text" },
];

export const courierInitialData = {
  noOfPcs: "",
  totalWeight: "",
  descriptionOfGoods: "",
  dimensionInCm: "",
  totalVolumeWeight: "",
};

export const courierInputs = [
  { name: "noOfPcs", label: "No Of Pcs", required: true, type: "text" },
  { name: "totalWeight", label: "Total Weight", required: true, type: "text" },

  {
    name: "descriptionOfGoods",
    label: "Description Of Goods",
    required: true,
    type: "text",
  },
  {
    name: "dimensionInCm",
    label: "Dimension In CM",
    required: true,
    type: "text",
  },
  {
    name: "totalVolumeWeight",
    label: "Total Volume Weight",
    required: true,
    type: "text",
  },
];
export const chargesInitialData = {
  inUSD: "",
  vat: "",
  totalUSD: "",
  fsc: "",
  total: "",
  value: "",
};

export const chargesInputs = [
  { name: "inUSD", label: "In USD", required: true, type: "text" },
  {
    name: "vat",
    label: "Vat",
    required: true,
    type: "text",
  },
  { name: "totalUSD", label: "Total USD", required: true, type: "text" },
  { name: "fsc", label: "FSC", required: true, type: "text" },
  { name: "total", label: "Total", required: true, type: "text" },
  {
    name: "value",
    label: "Value",
    required: true,
    type: "text",
  },
];

export const expendituresInitialData = {
  pickUpCost: "",
  desOrCost: "",
  others: "",
  tOrCost: "",
  conventionRate: "",
  inBdt: "",
  cOrShipper: "",
  cOrShipperInBdt: "",
  profit: "",
  date: "",
  time: "",
};

export const expendituresInputs = [
  { name: "pickUpCost", label: "Pick up Cost", required: true, type: "text" },
  { name: "desOrCost", label: "Des/Cost", required: true, type: "text" },
  {
    name: "others",
    label: "Others",
    required: true,
    type: "text",
  },
  { name: "tOrCost", label: "T/Cost", required: true, type: "text" },
  {
    name: "conventionRate",
    label: "Convention Rate",
    required: true,
    type: "text",
  },
  { name: "inBdt", label: "In BDT", required: true, type: "text" },
  { name: "cOrShipper", label: "C/Shipper", required: true, type: "text" },
  { name: "cOrShipperInBdt", label: "In BDT", required: true, type: "text" },
  {
    name: "profit",
    label: "Profit",
    required: true,
    type: "text",
  },
  {
    name: "date",
    label: "Date",
    required: true,
    type: "date",
  },
  {
    name: "time",
    label: "Time",
    required: true,
    type: "time",
  },
];
