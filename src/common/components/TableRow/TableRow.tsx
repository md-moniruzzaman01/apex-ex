import { emptyData } from "../../shared/config/constaints";
import { TableRowProps } from "./type";

const TableRow: React.FC<TableRowProps> = ({ title, data }) => {
  return (
    <div className="flex items-center">
      <div className="w-2/4 pl-10">{title || emptyData}</div>
      <div className="w-3/4 font-medium">{data || emptyData}</div>
    </div>
  );
};

export default TableRow;
