/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import Button from '@components/Button';
import HeaderWithCrossBtn from '../../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import InputWithValue from '../../../../common/components/InputWithValue';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';
import { authKey } from '../../../../shared/config/constaints';

import { showSwal } from '../../../../shared/Helpers/SwalShower';
import { useNavigate, useParams } from 'react-router-dom';
import { useEditCustomerMutation } from '../../../../redux/features/api/customer';
import { initialData, inputs } from './config/constants';
import { useGetRecipientQuery } from '../../../../redux/features/api/recipient';
import SearchFilterInputForBranch from './partials/Search Filter Input/SearchFilterInputForBranch';

const RecipientEdit = () => {
  const token = getFromLocalStorage(authKey);
  const navigate = useNavigate();
  const [sendersId, setSendersId] = useState('');
  const { id }: any = useParams();
  const { data } = useGetRecipientQuery({ token, id });
  // const { data:singleData } = useGetSingleRecipientQuery({ token, id });
  const singleData = data?.data?.find(
    (customer: any) => customer.id === parseInt(id)
  );

  const [editCustomer, { isLoading }] = useEditCustomerMutation();
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    if (singleData) {
      setFormData({
        accountNo: singleData.accountNo || initialData.accountNo,
        recipientsName: singleData.recipientsName || initialData.recipientsName,
        company: singleData.company || initialData.company,
        department: singleData.department || initialData.department,
        phone: singleData.phone || initialData.phone,
        email: singleData.email || initialData.email,
        address: singleData.address || initialData.address,
        city: singleData.city || initialData.city,
        zipCode: singleData.zipCode || initialData.zipCode,
        state: singleData.state || initialData.state,
        country: singleData.country || initialData.country,
        postalCode: singleData.postalCode || initialData.postalCode,
      });
      setSendersId(singleData.sendersId);
    }
  }, [singleData]);

  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFormData(initialData);
  };

  const handleSubmit = async () => {
    const fullData = { ...formData, profileImage: '' };
    const result = await editCustomer({ token, fullData, id });
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      handleClear();
      navigate('/users');
    }
  };

  return (
    <div className="flex items-center h-full">
      <div className="w-2/3 mx-auto bg-background rounded-md dark:bg-shadeOfGray p-8 ">
        <HeaderWithCrossBtn name="Edit Recipient Details" />
        <div className="grid grid-cols-2 gap-4 py-5 ">
          <SearchFilterInputForBranch
            data={sendersId}
            filterName="sendersId"
            labelName="Sender's ID"
            setData={setSendersId}
          />
          {inputs?.map((item, index) => (
            <InputWithValue
              key={index}
              onChange={handleInputChange}
              labelName={item?.label}
              inputName={item?.name}
              required={item?.required}
              className="bg-gray-200 text-solidBlack"
              value={formData[item?.name as keyof typeof initialData]}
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
            Edit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecipientEdit;
