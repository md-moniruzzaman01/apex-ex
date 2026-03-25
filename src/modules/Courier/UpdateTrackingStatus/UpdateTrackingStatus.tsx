/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// intarnal
import HeaderWithCrossBtn from '../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import InputWithValue from '../../../common/components/InputWithValue';
import { useCreateUserMutation } from '../../../redux/features/api/Others/user';
import { getFromLocalStorage } from '../../../shared/Helpers/local_storage';
import { authKey } from '../../../shared/config/constaints';

import { showSwal } from '../../../shared/Helpers/SwalShower';

import { initialData, inputs } from './config/constants';
import SearchFilterInputForBranch from './partials/Search Filter Input/SearchFilterInputForBranch';
import Button from '../../../common/components/Button';

const UpdateTrackingStatus = () => {
  const token = getFromLocalStorage(authKey);
  const [hwab, setHwab] = useState('');
  const [courierSelected, setCourierSelected] = useState([]);
  const navigate = useNavigate();

  const [createUser, { isLoading }] = useCreateUserMutation();

  const [formData, setFormData] = useState(initialData);
  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFormData(initialData);
    // setBranchId("");
    // setPowerId([]);
  };

  const handleSubmit = async () => {
    const fullData = { ...formData, profileImage: '' };
    console.log(fullData);
    const result = await createUser({
      token,
      fullData,
    });
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      handleClear();
      navigate('/users');
    }
  };
  return (
    <div className="flex items-center h-full">
      <div className="w-3/4 h-full mx-auto bg-background dark:bg-shadeOfGray rounded-md p-8   ">
        <HeaderWithCrossBtn name="Create A Recipient ID" />
        <div className="grid grid-cols-2 gap-4 py-5 ">
          <SearchFilterInputForBranch
            data={hwab}
            filterName="sendersId"
            labelName="HWAB"
            setData={setHwab}
          />
          <SearchFilterInputForBranch
            data={courierSelected}
            filterName="sendersId"
            labelName="Courier Selected"
            setData={setCourierSelected}
          />
          {inputs?.map((item, index) => (
            <InputWithValue
              key={index}
              onChange={handleInputChange}
              labelName={item?.label}
              inputName={item?.name}
              required={item?.required}
              className="bg-gray-200 text-solidBlack"
              inputType={item?.type}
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
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UpdateTrackingStatus;
