import { NavLink } from "react-router-dom";
import { DashboardHeaderForTableProps } from "./config/types";
import Button from "@components/Button";

const DashboardHeaderForTable: React.FC<DashboardHeaderForTableProps> = ({
  name,
  link,
}) => {
  return (
    <div className="flex justify-between items-center">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold">{name}</h2>
        <hr className="w-48 border-solidBlack border-b" />
      </div>
      <NavLink to={`${link}`} className="!bg-transparent">
        <Button link>See All</Button>
      </NavLink>
    </div>
  );
};

export default DashboardHeaderForTable;
