/* eslint-disable @typescript-eslint/no-explicit-any */
import { FC, useEffect, useRef, useState } from "react";

import { emptyData } from "@config/constaints";
import {
  getValue,
  handleAllCheckboxChange,
  handleCheckboxChange,
} from "./Helpers/handleCheckbox";
import { DynamicDropdown } from "./partials/DropDownMenu";

type ActionProps = {
  idkey?: string; // key in item data to use as id (default _id)
  delete?: (id: any) => void;
  view?: string; // route
  edit?: string; // route
};

type Avatar = {
  column: number;
  imgUrl: string;
  title?: string;
  subtitle?: string; // optional key (e.g. "email" or "client")
};


type MultiAvatar = {
  column: number;
  imgArray: string;
  imgUrl: string;
  name?: string;
};

type CommonTableProps = {
  headerData: string[];
  itemData: any[];
  dataLayout: string[];
  avatar?: Avatar;
  multiAvatar?: MultiAvatar;
  actions?: ActionProps;
  checkbox?: boolean;
  productData?: boolean;
  checkedRows?: any[];
  setCheckedRows?: any;
  loading?: boolean;
};

const CommonTable: FC<CommonTableProps> = ({
  headerData,
  itemData = [],
  dataLayout,
  avatar,
  multiAvatar,
  actions,
  checkbox,
  checkedRows = [],
  setCheckedRows,
  loading,
}) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const idkey = actions?.idkey || "_id"; // default fallback

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        openDropdownId &&
        dropdownRefs.current[openDropdownId] &&
        !dropdownRefs.current[openDropdownId]?.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdownId]);

  return (
    <div className={`w-full flex flex-col items-center py-8 ${itemData?.length && "pb-20"}`}>
      <div className=" w-full bg-background rounded-lg">
        {loading ? (
          <div className=" min-h-screen flex justify-center items-center"><p className="text-2xl text-gray-800 dark:text-gray-300">Loading...</p></div>
        ) : itemData?.length > 0 ? (
          <table className="table-auto w-full text-center border-collapse bg-solidWhite dark:bg-shadeOfGray">
            <thead className="bg-lightGray dark:bg-lightGray/80 text-shadeOfGray text-xs">
              <tr>
                {checkbox && (
                  <td className="border border-slateLightThird">
                    <label>
                      <input
                        type="checkbox"
                        className="checkbox form-checkbox h-5 w-5"
                        checked={checkedRows.length === itemData?.length}
                        onChange={() =>
                          handleAllCheckboxChange(
                            checkedRows,
                            setCheckedRows,
                            itemData,
                            idkey
                          )
                        }
                      />
                    </label>
                  </td>
                )}

                {headerData.map((title, idx) => (
                  <th key={idx} className="p-3 font-semibold">
                    {title}
                  </th>
                ))}
                {actions && <th className="p-3 font-semibold">Actions</th>}
              </tr>
            </thead>

            <tbody className="text-gray-800 dark:text-solidWhite text-xs">
              {itemData.map((item, Index) => {
                const actualId = getValue(item, idkey);

                return (
                  <tr
                    key={actualId || Index}
                    className="border-b dark:hover:bg-primary/20 hover:bg-lightGray transition-colors"
                  >
                    {checkbox && (
                      <td className="border border-slateLightThird">
                        <label>
                          <input
                            type="checkbox"
                            className="checkbox form-checkbox h-5 w-5"
                            checked={checkedRows.includes(actualId)}
                            onChange={() =>
                              handleCheckboxChange(
                                actualId,
                                checkedRows,
                                setCheckedRows
                              )
                            }
                          />
                        </label>
                      </td>
                    )}

                    {dataLayout.map((key, colIndex) => {
                      const value = getValue(item, key);
                      // Single avatar with title and subtitle
                      if (avatar && colIndex === avatar.column) {
                        const src = getValue(item, avatar.imgUrl);
                        const title = getValue(item, avatar.title || "") || "Unknown";
                        const subtitle = avatar.subtitle ? getValue(item, avatar.subtitle) : null;

                        return (
                          <td key={colIndex} className="p-3 text-left">
                            <div className="flex items-center gap-3">
                              {/* Avatar */}
                              {src ? (
                                <img
                                  src={src}
                                  alt={title}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
                                  {title[0]}
                                </div>
                              )}

                              {/* Text Info */}
                              <div className="flex flex-col text-left">
                                <span className="font-semibold text-gray-800 dark:text-white">{title}</span>
                                {subtitle && (
                                  <span className="text-gray-500 text-xs">{subtitle}</span>
                                )}
                              </div>
                            </div>
                          </td>
                        );
                      }


                      // Multiple avatars (modern overlapping design)
                      if (multiAvatar && colIndex === multiAvatar.column) {
                        const avatars = item[multiAvatar.imgArray] || [];
                        return (
                          <td key={colIndex} className="p-3 text-center">
                            <div className="flex justify-center -space-x-3">
                              {avatars.slice(0, 3).map((user: any, idx: number) => (
                                <img
                                  key={idx}
                                  src={user[multiAvatar.imgUrl] || "/default-avatar.png"}
                                  alt={user[multiAvatar?.name || ""] || "Avatar"}
                                  className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 shadow-sm"
                                  title={user[multiAvatar?.name || ""]}
                                />
                              ))}
                              {avatars.length > 3 && (
                                <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 text-xs flex items-center justify-center border-2 border-white dark:border-gray-800">
                                  +{avatars.length - 3}
                                </div>
                              )}
                            </div>
                          </td>
                        );
                      }


                      return <td key={colIndex} className="p-3">{value || emptyData}</td>;
                    })}
                    {actions && (
                      <td className="relative p-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const id = getValue(item, idkey);
                            setOpenDropdownId(openDropdownId === id ? null : id);
                          }}
                          className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                        >
                          Actions
                        </button>

                        {openDropdownId === getValue(item, idkey) && (
                          <DynamicDropdown
                            itemId={getValue(item, idkey)}
                            actions={actions}
                            dropdownRefs={dropdownRefs}
                            setOpenDropdownId={setOpenDropdownId}
                          />
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className=" flex items-center justify-center min-h-96"><p className='text-center text-gray-500 text-lg'>Nothing Found</p></div>
        )}
      </div>
    </div>
  );
};

export default CommonTable;
