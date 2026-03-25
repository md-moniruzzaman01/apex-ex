"use client";
import { useEffect, useState } from "react";
import { TableStatusProps } from "./config/types";
import { useSearchParams } from "react-router-dom";
import Button from "../Button";

const TableStatus: React.FC<TableStatusProps> = ({ btnValues, status }) => {
  const [activeRoute, setActiveRoute] = useState("");
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  useEffect(() => {
    if (!status) {
      const repairStatus = params.get("repair_status");
      setActiveRoute(repairStatus || "");
    } else {
      const statusValue = params.get("status");
      setActiveRoute(statusValue || "");
    }
  }, [status]);

  const setQuery = (paramName: string, paramValue: string) => {
    const queryParams = new URLSearchParams(window.location.search);
    if (paramValue === "") {
      queryParams.delete("brand_name");
      queryParams.delete("category");
      queryParams.delete("sort");
      queryParams.delete("repair_status");
      queryParams.delete("status");
      queryParams.delete("branch");
      queryParams.delete("searchTerm");
      queryParams.delete("category_name");
      queryParams.delete("start_Date");
      queryParams.delete("end_Date");
    } else {
      queryParams.set(paramName, paramValue); // Set the search parameter if paramValue is not empty
    }
    // router.push(`?${queryParams.toString()}`);
    window.history.pushState(null, "", `?${queryParams.toString()}`);
  };

  const handleFilter = (route: string) => {
    if (!status) {
      setQuery("repair_status", route);
    } else {
      setQuery("status", route);
    }
    setActiveRoute(route);
  };

  function capitalize(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  return (
    <div>
      <div className="flex gap-2 flex-wrap">
        {btnValues?.length > 0 && (
          <Button
            status
            className={`${
              activeRoute === "" ? "!bg-gray-200" : ""
            } !py-1`}
            onClick={() => handleFilter("")}
          >
            All
          </Button>
        )}
        {btnValues?.map((btnValue, index) => (
          <Button
            key={index}
            status
            className={`${
              activeRoute === `${btnValue?.label}`
                ? "!bg-gray-200"
                : ""
            } !py-1`}
            onClick={() => handleFilter(btnValue?.value ?? "")}
          >
            {btnValue?.label !== undefined && capitalize(btnValue?.label)}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default TableStatus;
