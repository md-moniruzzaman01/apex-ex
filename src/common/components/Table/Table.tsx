import { FC } from "react";
import { NavLink } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { TableBodyProps, TableProps } from "./config/types";
import { icons } from "../../shared/libs/Icons";

const Table: FC<TableProps> = ({ headerData, itemData, link = false }) => {
  return (
    <div className="flex justify-center w-full">
      <div className="overflow-x-auto w-full">
        <table className="table text-center w-full border border-collapse border-borderColor">
          <thead>
            <tr>
              {headerData.map((title: string, index: number) => (
                <th
                  className="border border-borderColor py-1 font-medium px-1"
                  key={index}
                >
                  {title}
                </th>
              ))}
              {link && (
                <th className="border border-borderColor">
                  {icons.VerticalThreeDots}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {itemData.map((item: TableBodyProps, index) => (
              <tr key={index}>
                {Object.values(item).map((value, index) => (
                  <td key={index} className="border border-borderColor py-1">
                    {value}
                  </td>
                ))}
                {link && (
                  <td className="border border-borderColor ">
                    <NavLink
                      className=" !text-solidBlack flex justify-center !bg-transparent"
                      to={`${link}`}
                    >
                      <IoMdEye />
                    </NavLink>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
