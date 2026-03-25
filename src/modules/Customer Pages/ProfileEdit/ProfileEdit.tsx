import { DndProvider } from "react-dnd";
import Input from "../../../common/components/Input";
import PhotoAttach from "../../../common/components/PhotoAttach/PhotoAttach";
import { HTML5Backend } from "react-dnd-html5-backend"; // or any other backend you prefer
import Button from "../../../common/components/Button";

const ProfileEdit = () => {
  return (
    <div className="space-y-10">
      {/* first row  */}
      <div className="bg-background p-5 relative border border-shadeOfGray">
        <div className=" w-1/2 flex  items-center gap-10 ">
          <div className="w-48">
            <DndProvider backend={HTML5Backend}>
              <PhotoAttach />
            </DndProvider>
          </div>
          <div className="space-y-4 font-medium ">
            <Input
              defaultValue="John Doe"
              className="!text-solidBlack text-xl"
            />
            <Input defaultValue="Admin" />
            <Input defaultValue="Dhaka, Bangladesh" />
          </div>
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
              <Input
                defaultValue="John"
                className="!text-solidBlack font-semibold"
              />
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Email Address
              </h3>
              <Input
                defaultValue="John@gmail.com"
                className="!text-solidBlack font-semibold"
              />
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">Bio</h3>
              <Input
                defaultValue="Frontend developer"
                className="!text-solidBlack font-semibold"
              />
            </div>
          </div>
          <div className="space-y-4 font-medium ">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Last Name
              </h3>
              <Input
                defaultValue="Doe"
                className="!text-solidBlack font-semibold"
              />
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Phone Number
              </h3>
              <Input
                defaultValue="01369852147"
                className="!text-solidBlack font-semibold"
              />
            </div>
          </div>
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
              <Input
                defaultValue="Bangladesh"
                className="!text-solidBlack font-semibold"
              />
            </div>
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                Postal Code
              </h3>
              <Input
                defaultValue="1280"
                className="!text-solidBlack font-semibold"
              />
            </div>
          </div>
          <div className="space-y-4 font-medium pr-10">
            <div className="space-y-1">
              <h3 className="font-medium text-profileDetailsTextColor">
                City/State
              </h3>
              <Input
                defaultValue="Dhaka"
                className="!text-solidBlack font-semibold"
              />
            </div>
          </div>
        </div>
      </div>

      {/* button  */}
      <div className="flex justify-center gap-20 items-center pt-8">
        <Button
          dangerBgTransparent
          sizeClass="px-8 py-2"
          className="!bg-background hover:!bg-lightShadeOfBlueGray"
        >
          Cancel
        </Button>
        <Button secondary sizeClass="px-8 py-2">
          Save
        </Button>
      </div>
    </div>
  );
};

export default ProfileEdit;
