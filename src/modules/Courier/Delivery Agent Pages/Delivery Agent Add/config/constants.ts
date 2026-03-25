export const initialData = {
  accountNo: "",
  deliveryAgentsName: "",
  company: "",
  phone: "",
  email: "",
  address1: "",
  address2: "",
  city: "",
  zipCode: "",
  state: "",
  country: "",
  postalCode: "",
};

export const inputs = [
  { name: "accountsNo", label: "Account's No", required: true },
  {
    name: "deliveryAgentsName",
    label: "Delivery Agent's Name",
    required: true,
  },
  { name: "company", label: "Company", required: true },
  { name: "phone", label: "Phone", required: true },
  { name: "email", label: "Email", required: true },
  { name: "address1", label: "Address 1", required: true },
  { name: "address2", label: "Address 2", required: true },
  { name: "city", label: "City", required: true },
  { name: "zipCode", label: "Zip Code", required: true },
  { name: "state", label: "State", required: true },
  { name: "country", label: "Country", required: true },
  { name: "postalCode", label: "Postal Code", required: true },
];
