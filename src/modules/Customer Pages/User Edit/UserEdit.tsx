/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import HeaderWithCrossBtn from "../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn";
import InputWithValue from "../../../common/components/InputWithValue";
import {
  useEditUserMutation,
  useGetSingleUserQuery,
} from "../../../redux/features/api/Others/user";
import { getFromLocalStorage } from "../../../shared/Helpers/local_storage";
import { authKey } from "../../../shared/config/constaints";

import { showSwal } from "../../../shared/Helpers/SwalShower";
import { useNavigate, useParams } from "react-router-dom";
import Button from "@components/Button";

const UserEdit = () => {
  const token = getFromLocalStorage(authKey);
  const { id } = useParams();
  const { data: singleData } = useGetSingleUserQuery({ token, id });
  const navigate = useNavigate();

  const [editUser, { isLoading }] = useEditUserMutation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNo: "",
    designation: "",
  });

  useEffect(() => {
    if (singleData?.data) {
      setFormData({
        name: singleData.data.details.name || "",
        email: singleData.data.details.email || "",
        contactNo: singleData.data.details.contactNo || "",
        designation: singleData.data.details.designation || "",
      });
    }
  }, [singleData]);

  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
      contactNo: "",
      designation: "",
    });
  };

  const handleSubmit = async () => {
    const fullData = { ...formData, profileImage: "" };
    const result = await editUser({ token, fullData, id });
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      handleClear();
      navigate("/users");
    }
  };

  return (
    <div className="flex items-center h-full">
      <div className="w-2/3 mx-auto bg-background rounded-md p-8 ">
        <HeaderWithCrossBtn name="User Add" />
        <div className="grid grid-cols-2 gap-4 py-5 ">
          <InputWithValue
            onChange={handleInputChange}
            labelName="Name"
            inputName="name"
            value={formData?.name}
            className="bg-gray-200 text-solidBlack"
          />
          <InputWithValue
            inputName="email"
            onChange={handleInputChange}
            labelName="Email"
            value={formData?.email}
            className="bg-gray-200 text-solidBlack"
          />
          <InputWithValue
            inputName="contactNo"
            onChange={handleInputChange}
            labelName="Number"
            value={formData?.contactNo}
            className="bg-gray-200 text-solidBlack"
          />
          <InputWithValue
            inputName="designation"
            onChange={handleInputChange}
            labelName="Designation"
            value={formData?.designation}
            className="bg-gray-200 text-solidBlack"
          />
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

export default UserEdit;
