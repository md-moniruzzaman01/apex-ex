import { FormDataType } from "./types";

export const userEditInputFields: [keyof FormDataType, string][] = [
  ["firstName", "First Name"],
  ["lastName", "Last Name"],
  ["email", "E-mail"],
  ["organization", "Organization"],
  ["phoneNumber", "Phone Number"],
  ["address", "Address"],
  ["state", "State"],
  ["zipCode", "Zip Code"],
];
export const defaultUserData: FormDataType = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  organization: "ThemeSelection",
  phoneNumber: "",
  address: "",
  state: "",
  zipCode: "",
  language: "",
};
