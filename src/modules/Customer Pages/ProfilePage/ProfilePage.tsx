/* eslint-disable @typescript-eslint/no-explicit-any */
import { NavLink } from "react-router-dom";
import userPhoto from "../../../assets/user.jpg";
import { icons } from "../../../shared/libs/Icons";
import { getFromLocalStorage } from "../../../shared/Helpers/local_storage";
import { authKey, emptyData } from "../../../shared/config/constaints";
import { useGetSingleUserQuery } from "../../../redux/features/api/Others/user";
import { getUser } from "../../../shared/Helpers/jwt";
import LoadingPage from "../../../common/components/LoadingPage/LoadingPage";
import ErrorShow from "@components/ErrorShow";
import Button from "@components/Button";

const ProfilePage = () => {
  const token = getFromLocalStorage(authKey);
  const user: any = getUser();
  const {
    data: singleData,
    isLoading,
    isError,
    error,
  } = useGetSingleUserQuery({ token, id: user?.id });

  if (isLoading) {
    return <LoadingPage fullPage />;
  }

  if (isError) {
    return <ErrorShow error={error} />;
  }

  return (
    <div className="space-y-10">
      {/* first row  */}
      <div className="bg-background p-5 relative border border-shadeOfGray">
        <div className=" w-1/2 flex  items-center gap-10 ">
          <div className="w-28">
            {singleData?.data?.details?.profileImage ? (
              <img
                className="w-full"
                src={singleData?.data?.details?.profileImage}
                alt=""
              />
            ) : (
              <img className="w-full" src={userPhoto} alt="" />
            )}
          </div>
          <div className="space-y-4 font-medium ">
            <h3 className="text-xl">{singleData?.data?.details?.name}</h3>
            <p className="text-profileDetailsTextColor uppercase">
              {singleData?.data?.role}
            </p>
            <p className="text-profileDetailsTextColor">Dhaka, Bangladesh</p>
          </div>
        </div>
        <div className="absolute top-5 right-5">
          <NavLink to={"/profile/profile-edit"}>
            <Button
              icon={icons.editBlack}
              edit
              className="text-profileDetailsTextColor"
            >
              Edit
            </Button>
          </NavLink>
        </div>
      </div>

      {/* second row  */}
      <div className="bg-background p-5 relative border border-shadeOfGray">
        <h1 className="font-medium text-xl pb-5">Personal Information</h1>
        <div className=" w-1/2 flex justify-between  gap-10 ">
          <div className="space-y-3">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                First Name
              </h3>
              <p className="font-semibold ">
                {singleData?.data?.details?.name}
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Email Address
              </h3>
              <p className="font-semibold ">{singleData?.data?.email}</p>
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">Bio</h3>
              <p className="font-semibold ">
                {singleData?.data?.details?.designation || emptyData}
              </p>
            </div>
          </div>
          <div className="space-y-4 font-medium ">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Last Name
              </h3>
              <p className="font-semibold ">
                {singleData?.data?.details?.lastName || emptyData}
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Phone Number
              </h3>
              <p className="font-semibold ">
                {singleData?.data?.details?.contactNo}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-5 right-5">
          <NavLink to={"/profile/profile-edit"}>
            <Button
              icon={icons.editBlack}
              edit
              className="text-profileDetailsTextColor"
            >
              Edit
            </Button>
          </NavLink>
        </div>
      </div>

      {/* third row  */}
      <div className="bg-background p-5 relative border border-shadeOfGray">
        <h1 className="font-medium text-xl pb-5">Address</h1>
        <div className=" w-1/2 flex justify-between  gap-10 ">
          <div className="space-y-3">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Country
              </h3>
              <p className="font-semibold ">Bangladesh</p>
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Postal Code
              </h3>
              <p className="font-semibold ">1213</p>
            </div>
          </div>
          <div className="space-y-4 font-medium pr-10">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                City/State
              </h3>
              <p className="font-semibold ">Dhaka</p>
            </div>
          </div>
        </div>
        <div className="absolute top-5 right-5">
          <NavLink to={"/profile/profile-edit"}>
            <Button
              icon={icons.editBlack}
              edit
              className="text-profileDetailsTextColor"
            >
              Edit
            </Button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
