import { EditCardProps } from "./type";

const EditCard: React.FC<EditCardProps> = ({
  label,
  placeholder = "Write here...",
  type = "text",
  name,
  IsDisabled = false,
  className,
  value,
  onChange,
  required,
  bgColor = "bg-gray-200",
}) => {
  return (
    <div className={`${bgColor} rounded-md p-5 `}>
      <h2>{label}</h2>
      <hr className="border-b border-editCardBorderColor w-1/2 my-2" />
      <div>
        <input
          required={required}
          value={value}
          name={name}
          type={type}
          disabled={IsDisabled}
          placeholder={placeholder}
          className={`${className} border-2 w-full bg-transparent rounded-sm  py-2 pl-2 text-solidBlack`}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default EditCard;
