import { useState } from 'react';
import Button from '@components/Button';
import HeaderWithCrossBtn from '../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import { inputFields } from './config/constants';
import InputWithValue from '../../../common/components/InputWithValue';
import { useChangePasswordMutation } from '../../../redux/features/api/Authentication/authentication';
import { getFromLocalStorage } from '../../../shared/Helpers/local_storage';
import { authKey } from '../../../shared/config/constaints';
import { showSwal } from '../../../shared/Helpers/SwalShower';

const SettingPage = () => {
  const token = getFromLocalStorage(authKey);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const [fullData, setFullData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async () => {
    const result = await changePassword({ token, fullData });
    showSwal(result);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFullData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setFullData({ email: '', password: '' });
  };

  return (
    <div className="pt-10">
      <div className="w-2/3 h-full mx-auto bg-background dark:bg-shadeOfGray rounded-md p-8  ">
        <HeaderWithCrossBtn name="Change Password" />
        <div className="space-y-3 py-5">
          {inputFields?.map((field, index) => (
            <InputWithValue
              key={index}
              labelName={field?.label}
              inputName={field?.name}
              required={field?.required}
              onChange={handleChange}
              inputType={field?.type}
            />
          ))}
        </div>

        <div className="flex justify-center gap-20 items-center pt-8">
          <Button
            onClick={handleClear}
            dangerBgTransparent
            sizeClass="px-8 py-2"
            className="!text-red-600  rounded-lg"
          >
            Cancel
          </Button>
          <Button
            loading={isLoading}
            onClick={handleSubmit}
            secondary
            sizeClass="px-8 py-2"
            className="dark:bg-primary"
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingPage;
