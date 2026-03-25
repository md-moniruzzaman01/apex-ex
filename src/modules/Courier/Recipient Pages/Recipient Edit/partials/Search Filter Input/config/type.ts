/* eslint-disable @typescript-eslint/no-explicit-any */
export type OptionType = {
  id: string | number;
  name: string;
  contact_person?: string;
  company?: string;
};

export type SearchFilterInputProps = {
  options?: OptionType[];
  labelName: string;
  filterName: string;
  data: any;
  setData: (value: any) => void;
  required?: boolean;
  isMulti?: boolean;
  defaultValue?: string;
  placeholder?: string;
  className?: string;
  isDisabled?: boolean;
  loading?: boolean;
};
