import * as React from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DatePickerProps } from "./type";

const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  className = "rounded-sm",
}) => {
  return (
    <ReactDatePicker
      selected={value}
      onChange={(date: Date) => onChange(date)}
      className={`${className} px-1 py-2 w-full border border-borderColor  text-inputTextColor`}
    />
  );
};

export default DatePicker;
