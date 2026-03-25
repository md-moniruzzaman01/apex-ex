/* eslint-disable @typescript-eslint/no-explicit-any */
import { NavLink } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { TableHeaderProps } from "./config/types";

const TableWithLink = ({
  HeaderData,
  Link,
  itemData,
}: {
  HeaderData: TableHeaderProps[];
  Link?: string;
  itemData: any;
}) => {
  return (
    <>
      <div className="flex justify-center w-full">
        <div className="overflow-x-auto w-full">
          <table className="table text-center w-full border border-collapse border-gray-800">
            {/* head */}
            <thead className="bg-[#D9D9D9]">
              <tr>
                {HeaderData &&
                  HeaderData.map((title: string, index: number) => (
                    <th className="border border-gray-800" key={index}>
                      {title}
                    </th>
                  ))}
                <th className="border border-gray-800"></th>
              </tr>
            </thead>
            <tbody>
              {itemData.map((item: any, index: number) => (
                <tr key={index}>
                  <td className="border border-gray-800">{item.order_id}</td>
                  <td className="border border-gray-800">12/12/2023</td>
                  <td className="border border-gray-800">John doe</td>
                  <td className="border border-gray-800">Monitor</td>
                  <td className="border border-gray-800">No display</td>
                  <td className="border border-gray-800">Acer</td>
                  <td className="border border-gray-800">No Assign</td>
                  <td className="border border-gray-800">Progress</td>
                  <td className="border border-gray-800 ">
                    {Link && (
                      <NavLink
                        className=" !text-solidBlack flex justify-center"
                        to={`${Link}`}
                      >
                        <IoMdEye />
                      </NavLink>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TableWithLink;
