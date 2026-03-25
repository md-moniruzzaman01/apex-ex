/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//intarnal
import HeaderWithCrossBtn from '../../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import InputWithValue from '../../../../common/components/InputWithValue';
import { useCreateUserMutation } from '../../../../redux/features/api/Others/user';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';
import { authKey } from '../../../../shared/config/constaints';

import { showSwal } from '../../../../shared/Helpers/SwalShower';

import {
  chargesInitialData,
  chargesInputs,
  courierInitialData,
  courierInputs,
  expendituresInitialData,
  expendituresInputs,
  originInitialData,
  originInputs,
  recipientInitialData,
  recipientInputs,
  senderInitialData,
  sendersInputs,
} from './config/constants';
import SearchFilterInputForBranch from './partials/Search Filter Input/SearchFilterInputForBranch';
import Button from '@components/Button';

const OrderAdd = () => {
  const token = getFromLocalStorage(authKey);
  const [companyName, setCompanyName] = useState('');
  const [company, setCompany] = useState('');
  const [destination, setDestination] = useState('');
  const [parcelType, setParcelType] = useState('');
  const [totalChargeableWeight, setTotalChargeableWeight] = useState('');
  const [charges, setCharges] = useState('');
  // const [powerId, setPowerId] = useState([]);
  const navigate = useNavigate();

  const [createUser, { isLoading }] = useCreateUserMutation();

  const [formData, setFormData] = useState(senderInitialData);
  const [formDataTwo, setFormDataTwo] = useState(originInitialData);
  const [formDataThree, setFormDataThree] = useState(recipientInitialData);
  const [formDataFour, setFormDataFour] = useState(courierInitialData);
  const [formDataFive, setFormDataFive] = useState(chargesInitialData);
  const [formDataSix, setFormDataSix] = useState(expendituresInitialData);
  const handleInputChange = (e: any, setData: any) => {
    setData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFormData(senderInitialData);
    // setBranchId("");
    // setPowerId([]);
  };

  const handleSubmit = async () => {
    const fullData = {
      ...formData,
      ...formDataTwo,
      ...formDataThree,
      ...formDataFour,
      ...formDataFive,
      ...formDataSix,
      profileImage: '',
    };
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
    <div className="flex items-center ">
      <div className="w-full h-full mx-auto bg-background dark:bg-shadeOfGray rounded-md p-8 ">
        <HeaderWithCrossBtn name="Order Entry Form" />
        {/* senders info  */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Sender Information:
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={companyName}
              filterName="sendersId"
              labelName="Company Name"
              setData={setCompanyName}
            />
            {sendersInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormData)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack "
                inputType={item?.type}
              />
            ))}
          </div>
        </div>
        {/*  Origin/Destination */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Origin/Destination:
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {originInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormDataTwo)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}

            <SearchFilterInputForBranch
              data={destination}
              filterName="sendersId"
              labelName="Destination"
              setData={setDestination}
            />
          </div>
        </div>
        {/*  Recipient Information */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Recipient Information
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={company}
              filterName="sendersId"
              labelName="Company"
              setData={setCompany}
            />
            {recipientInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormDataThree)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
          </div>
        </div>
        {/*  Courier Details */}
        <div>
          <h4 className="text-primary text-sm py-5">Courier Details:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={parcelType}
              filterName="sendersId"
              labelName="Parcel Type"
              setData={setParcelType}
            />
            {courierInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormDataFour)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
            <SearchFilterInputForBranch
              data={totalChargeableWeight}
              filterName="sendersId"
              labelName="Total Chargeable Weight"
              setData={setTotalChargeableWeight}
            />
          </div>
        </div>
        {/*  charges  */}
        <div>
          <h4 className="text-primary text-sm py-5">Charges:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {chargesInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormDataFive)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
            <SearchFilterInputForBranch
              data={charges}
              filterName="sendersId"
              labelName="Charges"
              setData={setCharges}
            />
          </div>
        </div>
        {/*  Expenditures  */}
        <div>
          <h4 className="text-primary text-sm py-5">Expenditures:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {expendituresInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                onChange={e => handleInputChange(e, setFormDataSix)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
          </div>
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

export default OrderAdd;
