import { PartDetailsCardProps } from './config/types';

const PartDetailsCard: React.FC<PartDetailsCardProps> = ({ label, value }) => (
  <div className="flex justify-between border-b pb-2">
    <span className="text-gray-500 font-medium">{label}:</span>
    <span className="text-gray-800 font-semibold">{value}</span>
  </div>
);

export default PartDetailsCard;
