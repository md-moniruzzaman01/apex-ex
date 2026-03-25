import { CardProps } from "./type";

const Card: React.FC<CardProps> = ({ title,  className, children }) => {
  return (
    <div className={`bg-white dark:bg-shadeOfGray dark:text-white rounded-2xl shadow p-5 flex flex-col w-full max-w-48  ${className}`}>
      <p className="text-gray-500 dark:text-stone-400 mb-1 font-medium">{title}</p>
      <div className="text-gray-700 dark:text-stone-300">{children}</div>
    </div>
  );
};

export default Card;