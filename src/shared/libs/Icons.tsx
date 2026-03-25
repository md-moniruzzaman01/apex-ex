import FullBox from "./custom icons/FullBox";
import { LuLayoutDashboard, LuUsers, LuWarehouse } from "react-icons/lu";
import {
  MdOutlineNoteAlt,
  MdOutlineTipsAndUpdates,
  MdOutlineEventNote,
  MdKeyboardArrowUp,
  MdDeleteOutline,
  MdOutlineKeyboardArrowDown,
  MdOutlineEmail,
} from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import {
  IoMenuOutline,
  IoLogOut,
  IoArrowBackOutline,
  IoShieldCheckmarkOutline,
  IoReaderSharp ,
} from "react-icons/io5";

import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaCoins,
  FaAddressBook,
  FaBug,
  FaRegBell,
  FaSearchLocation,
  FaClipboardList 
} from "react-icons/fa";

import { IoMdSettings,IoIosHelpCircleOutline  } from "react-icons/io";
import { FiBox, FiEdit } from "react-icons/fi";
import { FaChevronLeft, FaChevronRight, FaPager } from "react-icons/fa6";
import { TbUsersGroup } from "react-icons/tb";
import { PiWarehouse } from "react-icons/pi";
import { TbTruckDelivery,TbHistoryToggle  } from "react-icons/tb";
import { RiPagesLine } from "react-icons/ri";

import VerticalThreeDots from "./custom icons/VerticalThreeDots";
import CrossIcon from "./custom icons/CrossIcon";
import EditIcon from "./custom icons/EditIcon";
import EditIconBlack from "./custom icons/EditIconBlack";


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const icons: any = {
  full_box: <FullBox/>,
  dashboard: <LuLayoutDashboard className="text-2xl" />,
  orderentry: <MdOutlineNoteAlt className="text-2xl" />,
  updatestatus: <MdOutlineTipsAndUpdates className="text-2xl" />,
  profile: <CgProfile className="text-2xl" />,
  settings: <IoMdSettings className="text-2xl" />,
  logout: <IoLogOut className="text-2xl" />,
  VerticalThreeDots: <VerticalThreeDots />,
  cross: <CrossIcon />,
  edit: <EditIcon />,
  editBlack: <EditIconBlack />,
  menu: <IoMenuOutline className="text-2xl cursor-pointer" />,
  users: <LuUsers className="text-2xl" />,
  pod: <FiBox className="text-xl" />,
  page: <FaPager className="text-2xl" />,
  delete: <MdDeleteOutline className="text-2xl" />,
  partners: <TbUsersGroup className="text-2xl" />,
  warehouse: <PiWarehouse className="text-xl" />,
  coins: <FaCoins className="text-2xl" />,
  arrowUp: <MdKeyboardArrowUp className="text-2xl" />,
  arrowDown: <MdOutlineKeyboardArrowDown className="text-2xl" />,
  delivery: <TbTruckDelivery className="text-2xl" />,
  event: <MdOutlineEventNote className="text-xl" />,
  rightArrow: <FaChevronRight />,
  leftArrow: <FaChevronLeft />,
  back: <IoArrowBackOutline />,
  order: <RiPagesLine className="text-2xl" />,
  update: <FiEdit className="text-xl" />,
  FaFacebook: <FaFacebook size={20} />,
  FaTwitter: <FaTwitter size={20} />,
  FaLinkedin: <FaLinkedin size={20} />,
  FaInstagram: <FaInstagram size={20} />,
  email: <MdOutlineEmail size={20} />,
  sheild: <IoShieldCheckmarkOutline size={20} />,
  addressBook: <FaAddressBook size={20} />,
  warehouse2: <LuWarehouse size={20} />,
  bug: <FaBug size={20} />,
  bell: <FaRegBell  size={20} />,
  help: <IoIosHelpCircleOutline   size={20} />,
  history: <TbHistoryToggle    size={20} />,
  locationSearch: <FaSearchLocation     size={20} />,
  list: <FaClipboardList      size={20} />,
  reader: <IoReaderSharp       size={20} />,
};
