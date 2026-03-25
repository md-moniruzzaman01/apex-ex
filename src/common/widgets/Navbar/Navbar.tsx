/* eslint-disable @typescript-eslint/no-explicit-any */
import { Menu, Transition } from "@headlessui/react";
import { Fragment, useEffect, useState } from "react";
import NotificationIcon from "../../../shared/libs/custom icons/NotificationIcon";
import SettingIcon from "../../../shared/libs/custom icons/SettingIcon";
import ProfileIcon from "../../../shared/libs/custom icons/ProfileIcon";
import { NavLink } from "react-router-dom";
import {
  getFromLocalStorage,
  setToLocalStorage,
} from "../../../shared/Helpers/local_storage";
import { authKey } from "../../../shared/config/constaints";
import { getUser } from "../../../shared/Helpers/jwt";
import { useGetSingleUserQuery } from "../../../redux/features/api/Others/user";

import logo from "../../../assets/logo.png";
import { toggleDarkMode } from "../../../shared/Helpers/handleThemeToggle";
import { FiMoon, FiSun } from "react-icons/fi";
import Button from "@components/Button";
import { dashboardSidebarLinks } from "@widgets/Sidebar/config/const";
import SearchBar from "./partials/UnivercelSearch";
const Navbar = () => {
  const token = getFromLocalStorage(authKey);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const user: any = getUser();
  const { data: singleData } = useGetSingleUserQuery({ token, id: user?.id });

  useEffect(() => {
    const root = document.getElementById("dashboard");
    const storedTheme = getFromLocalStorage("theme");

    if (root) {
      if (storedTheme === "dark") {
        setIsDarkMode(true);
        root.classList.add("dark");
      } else if (storedTheme === "light") {
        setIsDarkMode(false);
        root.classList.remove("dark");
        root.classList.add("light");
      } else if (!storedTheme) {
        setToLocalStorage("theme", "light");
      }
    }
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center py-2 px-3 bg-solidWhite dark:bg-shadeOfGray rounded-md">
        <div className="inline-flex gap-2">
          <div className="w-11 mt-1">
            <img src={logo} alt="EG logo" />
          </div>
          <div className="text-2xl mt-2 font-semibold  text-primary">
            Smart{" "}
            <span className=" text-shadeOfGray dark:text-solidWhite">
              Courier
            </span>
          </div>
        </div>

        <SearchBar links={dashboardSidebarLinks} />

        <div className="flex justify-center items-center gap-10">
          <div>
            <div
              onClick={() => toggleDarkMode({ isDarkMode, setIsDarkMode })}
              className="flex items-center justify-center gap-2 px-3 py-1 bg-shadeOfGray dark:bg-primary text-solidBlack dark:text-solidWhite rounded-full shadow-lg transition-all transform hover:scale-105 focus:ring-4 focus:ring-gray-400 dark:focus:ring-gray-600"
            >
              {isDarkMode ? (
                <>
                  <FiSun className="text-yellow-300 w-6 h-6 animate-pulse" />
                  <span className="text-sm font-medium transition-opacity duration-300 ease-in-out">
                    Light
                  </span>
                </>
              ) : (
                <>
                  <FiMoon className="text-blue-500 w-6 h-6 animate-pulse" />
                  <span className="text-sm font-medium transition-opacity duration-300 ease-in-out text-white">
                    Dark
                  </span>
                </>
              )}
            </div>
          </div>

          {/* notification icon */}
          <div>
            <Menu as="div" className="relative inline-block text-left">
              <div>
                <Menu.Button className="flex justify-center gap-2 items-center bg-transparent border-0 cursor-pointer">
                  <div>
                    <NotificationIcon />
                    <span className="w-[14px] h-[14px] rounded-full bg-[#FF0032] absolute top-0 right-0 flex items-center justify-center text-[12px] text-solidWhite">
                      0
                    </span>
                  </div>
                </Menu.Button>
              </div>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2  origin-top-right divide-y divide-gray-100 rounded-md bg-background shadow-lg ring-1 ring-black/5 focus:outline-none">
                  <div
                    tabIndex={0}
                    className="absolute right-0 z-40 mt-3  w-52 bg-base-500 shadow"
                  >
                    <div className="bg-background dark:bg-slate-400 rounded-md">
                      <h3 className="pt-3  font-semibold text-center">
                        New Courier
                      </h3>
                      <h3 className="pt-1 text-center">courier booked :258963</h3>
                      <hr className="mt-2" />
                      <div className="py-3 pl-5">
                        <p>Notification</p>
                      </div>
                    </div>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>

          {/* setting icon */}
          <div>
            <Menu as="div" className="relative inline-block text-left">
              <div>
                <Menu.Button className="flex justify-center gap-2 items-center bg-transparent border-0 cursor-pointer">
                  <SettingIcon />
                </Menu.Button>
              </div>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2  origin-top-right divide-y  rounded-md bg-background shadow-lg ring-1 ring-black/5 focus:outline-none">
                  <div
                    tabIndex={0}
                    className="absolute right-0 mt-3 z-40 w-52 bg-base-500 shadow"
                  >
                    <div className="bg-background dark:bg-slate-400 rounded-md">
                      <h3 className="pt-3 pl-5 font-semibold">Settings</h3>
                      <hr className="mt-2" />
                      <div className="py-3 pl-5">
                        <NavLink
                          className="hover:bg-transparent !bg-transparent"
                          to={"/settings"}
                        >
                          <Button link>Change Password</Button>
                        </NavLink>
                      </div>
                    </div>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
          {/* user icon  */}
          <div>
            <Menu as="div" className="relative inline-block text-left ">
              <div>
                <Menu.Button className="flex justify-center gap-2 items-center bg-transparent border-0 cursor-pointer">
                  <ProfileIcon />
                </Menu.Button>
              </div>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2  origin-top-right divide-y  rounded-md bg-background shadow-lg ring-1 ring-black/5 focus:outline-none">
                  <div
                    tabIndex={0}
                    className="absolute right-0 mt-3 z-40 w-52  shadow"
                  >
                    <div className="bg-background dark:bg-slate-400 rounded-md">
                      <h3 className="pt-3  font-semibold text-center">
                        {singleData?.data?.details?.name}
                      </h3>
                      <h3 className="pt-1 text-center">
                        ID: {singleData?.data?.id}
                      </h3>
                      <hr className="mt-2" />
                      <div className="py-3 px-2 text-center text-xs break-words">
                        <p>{singleData?.data?.details?.email}</p>
                      </div>
                    </div>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
