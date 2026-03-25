import { InputProps } from "./type";

const Input: React.FC<InputProps> = ({
  labelName,
  inputPlaceholder = "Write here...",
  inputType = "text",
  inputName,
  IsDisabled = false,
  className,
  defaultValue,
}) => {
  return (
    <div>
      <div>
        <div className={`w-full ${labelName && "space-y-1"}`}>
          <div className="label">
            <label className="text-lg font-medium">{labelName}</label>
          </div>
          <input
            defaultValue={defaultValue}
            name={inputName}
            type={inputType}
            disabled={IsDisabled}
            placeholder={inputPlaceholder}
            className={`${className} border-2 w-full rounded-sm  py-2 pl-2 text-inputTextColor`}
          />
        </div>
      </div>
    </div>
  );
};

export default Input;
