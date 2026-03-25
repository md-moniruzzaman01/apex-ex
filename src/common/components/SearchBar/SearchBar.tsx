import { useState } from "react";
import Button from "../Button";
import DatePicker from "../DatePicker/DatePicker";
import { SearchBarProps } from "./type";
import { NavLink } from "react-router-dom";

const SearchBar: React.FC<SearchBarProps> = ({
  name = "hello",
  btnName,
  link,
}) => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  return (
    <div className="flex items-center justify-between bg-background p-5 rounded-md">
      <h1 className="text-2xl font-semibold">{name}</h1>
      <div className="flex gap-2">
        <DatePicker
          className="rounded-md"
          onChange={setStartDate}
          value={startDate}
        />
        <DatePicker
          className="rounded-md"
          onChange={setEndDate}
          value={endDate}
        />
        <Button primary>Search</Button>
      </div>
      {link && (
        <NavLink to={`${link}`}>
          <div>
            <Button secondary>{btnName}</Button>
          </div>
        </NavLink>
      )}
    </div>
  );
};

export default SearchBar;
