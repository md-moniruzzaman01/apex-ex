/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import HeaderWithCrossBtn from '../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import InputWithValue from '../../../common/components/InputWithValue';
import { getFromLocalStorage } from '../../../shared/Helpers/local_storage';
import { authKey } from '../../../shared/config/constaints';

import { showSwal } from '../../../shared/Helpers/SwalShower';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useEditCustomerMutation,
  useGetCustomersQuery,
} from '../../../redux/features/api/customer';
import { initialData, inputs } from './config/constants';
import Button from '@components/Button';

const CustomerEdit = () => {
  const token = getFromLocalStorage(authKey);
  const navigate = useNavigate();
  const { id }: any = useParams();
  const { data } = useGetCustomersQuery({ token, id });
  // const { data:singleData } = useGetSingleCustomerQuery({ token, id });
  const singleData = data?.data?.find(
    (customer: any) => customer.id === parseInt(id)
  );

  const [editCustomer, { isLoading }] = useEditCustomerMutation();
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    if (singleData) {
      setFormData({
        accountNo: singleData.accountNo || initialData.accountNo,
        sendersName: singleData.sendersName || initialData.sendersName,
        phone: singleData.phone || initialData.phone,
        email: singleData.email || initialData.email,
        company: singleData.company || initialData.company,
        address: singleData.address || initialData.address,
        city: singleData.city || initialData.city,
        country: singleData.country || initialData.country,
        zipCode: singleData.zipCode || initialData.zipCode,
        postalCode: singleData.postalCode || initialData.postalCode,
      });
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
      <div className="w-2/3 h-full mx-auto bg-background dark:bg-shadeOfGray rounded-md p-8 ">
        <HeaderWithCrossBtn name="Edit Customer Details" />
        <div className="grid grid-cols-2 gap-4 py-5 ">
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

export default CustomerEdit;
