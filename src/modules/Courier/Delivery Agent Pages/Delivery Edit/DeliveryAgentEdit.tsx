/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import HeaderWithCrossBtn from "../../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn";
import InputWithValue from "../../../../common/components/InputWithValue";
import { getFromLocalStorage } from "../../../../shared/Helpers/local_storage";
import { authKey } from "../../../../shared/config/constaints";

import { showSwal } from "../../../../shared/Helpers/SwalShower";
import { useNavigate, useParams } from "react-router-dom";
import { initialData, inputs } from "./config/constants";
import {
  useEditDeliveryAgentMutation,
  useGetDeliveryAgentsQuery,
} from "../../../../redux/features/api/deliveryAgent";
import SearchFilterInputForBranch from "./partials/Search Filter Input/SearchFilterInputForBranch";
import Button from "@components/Button";

const DeliveryAgentEdit = () => {
  const token = getFromLocalStorage(authKey);
  const navigate = useNavigate();
  const { id }: any = useParams();
  const { data } = useGetDeliveryAgentsQuery({ token, id });
  // const { data:singleData } = useGetSingleDeliveryAgent({ token, id });
  const singleData = data?.data?.find(
    (customer: any) => customer.id === parseInt(id)
  );

  const [editCustomer, { isLoading }] = useEditDeliveryAgentMutation();
  const [sendersId, setSendersId] = useState("");

  const [formData, setFormData] = useState(initialData);
  console.log(formData);
  useEffect(() => {
    if (singleData) {
      setFormData({
        company: singleData.company || initialData.company,
        accountNo: singleData.accountNo || initialData.accountNo,
        deliveryAgentsName:
          singleData.deliveryAgentsName || initialData.deliveryAgentsName,
        phone: singleData.phone || initialData.phone,
        email: singleData.email || initialData.email,
        address1: singleData.address1 || initialData.address1,
        address2: singleData.address2 || initialData.address2,
        city: singleData.city || initialData.city,
        state: singleData.state || initialData.state,
        country: singleData.country || initialData.country,
        zipCode: singleData.zipCode || initialData.zipCode,
        postalCode: singleData.postalCode || initialData.postalCode,
      });
    }
  }, [singleData]);
  console.log(singleData);
  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFormData(initialData);
  };

  const handleSubmit = async () => {
    const fullData = { ...formData, profileImage: "" };
    const result = await editCustomer({ token, fullData, id });
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      handleClear();
      navigate("/users");
    }
  };

  return (
    <div className="flex items-center h-full">
      <div className="w-2/3 mx-auto bg-background rounded-md p-8 ">
        <HeaderWithCrossBtn name="Edit Delivery Agent Details" />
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
          >
            Cancel
          </Button>
          <Button
            loading={isLoading}
            onClick={handleSubmit}
            secondary
            sizeClass="px-8 py-2"
          >
            Edit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeliveryAgentEdit;
