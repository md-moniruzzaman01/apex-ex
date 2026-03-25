export type EditCardProps = {
  label?: string;
  isDisabled?: boolean;
  bgColor?: string;
  placeholder?: string;
  type?: string;
  name?: string;
  IsDisabled?: boolean;
  className?: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
};
