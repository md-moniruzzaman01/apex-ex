export const initialData = {
  hwab: "",
  currentStatus: "",
  date: "",
  time: "",
  information: "",
  courierSelected: "",
  courierTNo: "",
};

export const inputs = [
  { name: "hwab", label: "HWAB #", required: true, type: "text" },
  {
    name: "currentStatus",
    label: "Current Status",
    required: true,
    type: "text",
  },
  { name: "date", label: "Date", required: true, type: "date" },
  { name: "time", label: "Time", required: true, type: "time" },
  { name: "information", label: "Information", required: true, type: "text" },
  {
    name: "courierSelected",
    label: "Courier Selected",
    required: true,
    type: "text",
  },
  {
    name: "courierTNo",
    label: "Courier T. Number",
    required: true,
    type: "text",
  },
];
