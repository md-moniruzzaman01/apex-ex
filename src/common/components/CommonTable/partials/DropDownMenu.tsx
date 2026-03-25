import { FC } from "react";
import { IoMdEye } from "react-icons/io";
import { MdModeEdit } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { icons } from "@libs/Icons";

type DynamicDropdownProps = {
  itemId: string;
  actions: {
    delete?: (id: string) => void;
    view?: string; // route
    edit?: string; // route
  };
  dropdownRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  setOpenDropdownId: React.Dispatch<React.SetStateAction<string | null>>;
};

export const DynamicDropdown: FC<DynamicDropdownProps> = ({
  itemId,
  actions,
  dropdownRefs,
  setOpenDropdownId,
}) => {
  return (
    <div
      ref={(el) => {
        dropdownRefs.current[itemId] = el;
      }}
      className="absolute right-0 top-full mt-1 w-32 bg-white dark:bg-gray-800 border rounded shadow z-50"
    >
      <ul>
        {actions.view && (
          <li className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
            <NavLink
              to={`${actions.view}/${itemId}`}
              className="flex items-center gap-2"
              onClick={() => setOpenDropdownId(null)}
            >
              <IoMdEye /> View
            </NavLink>
          </li>
        )}

        {actions.edit && (
          <li className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700">
            <NavLink
              to={`${actions.edit}/${itemId}`}
              className="flex items-center gap-2"
              onClick={() => setOpenDropdownId(null)}
            >
              <MdModeEdit /> Edit
            </NavLink>
          </li>
        )}

        {actions.delete && (
          <li
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 cursor-pointer"
            onClick={() => {
              actions.delete!(itemId);
              setOpenDropdownId(null);
            }}
          >
            {icons.delete} Delete
          </li>
        )}
      </ul>
    </div>
  );
};
