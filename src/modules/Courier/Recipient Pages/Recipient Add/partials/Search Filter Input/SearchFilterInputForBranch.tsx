/* eslint-disable @typescript-eslint/no-explicit-any */
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import './SearchFilterInput.css';
import { SearchFilterInputProps } from './config/type';

const SearchFilterInputForBranch: React.FC<SearchFilterInputProps> = ({
  options = [],
  labelName,
  filterName,
  data,
  setData,
  required = false,
  isMulti = false,
  defaultValue,
  placeholder = '',
  className = 'w-full h-full !m-0 !p-0',
  isDisabled = false,
  loading = false,
}) => {
  const animatedComponents = makeAnimated();

  const handleChangeArray = (
    e: { value: any; label: string; id?: string } | null
  ) => {
    if (isMulti) {
      setData(Array.isArray(e) ? e.map(x => x?.value) : []);
    } else {
      setData(e?.id);
    }
  };

  const transformedOptions = options?.length
    ? options.map(option => ({
        value: option?.id,
        label: option?.name,
      }))
    : [];

  const transformedOption = options?.length
    ? options.map(option => ({
        ...option,
        value: option?.id,
        label: option?.name,
      }))
    : [];

  return (
    <div className="space-y-1">
      <div className="label">
        <label className="text-lg font-semibold text-shadeOfGray dark:text-solidWhite ">
          {labelName}
        </label>
      </div>
      <div>
        <Select
          isLoading={loading}
          className={`${className} `}
          placeholder={placeholder || 'Select'}
          isDisabled={isDisabled}
          required={required}
          name={filterName}
          styles={{
            control: provided => ({
              ...provided,
              padding: '2px',
            }),
          }}
          closeMenuOnSelect={!isMulti}
          components={animatedComponents}
          defaultInputValue={defaultValue}
          defaultValue={isMulti ? [transformedOptions[2]] : undefined}
          isMulti={isMulti}
          options={isMulti ? transformedOptions : transformedOption}
          value={
            isMulti
              ? transformedOptions.filter(obj => data.includes(obj.value))
              : transformedOption.find(obj => obj.id === data?.id && data?.name)
          }
          onChange={e =>
            handleChangeArray(e as { value: any; label: string } | null)
          }
        />
      </div>
    </div>
  );
};

export default SearchFilterInputForBranch;
