import Button from "@components/Button";
import loginImg from "../../../assets/Rectangle 13.jpg";
import loginImgLayer from "../../../assets/Rectangle 57.jpg";
import Input from "../../../common/components/Input";

const RegisterPage = () => {
  return (
    <div className="flex justify-between h-screen">
      <div className="w-1/2 h-screen relative overflow-hidden">
        <img className="object-cover w-full h-full" src={loginImg} alt="" />
        <img
          className="absolute top-0 left-0 opacity-70"
          src={loginImgLayer}
          alt=""
        />
        <h1 className="absolute top-80 right-0 left-0 text-center font-semibold text-4xl text-solidWhite ">
          Warehouse
        </h1>
      </div>

      <div className="w-1/2 h-screen flex  items-center">
        <div className="w-full px-28">
          <h1 className="font-medium text-4xl text-center">Create Account</h1>
          <div>
            <h4 className="text-center font-medium text-2xl pt-10">Sign Up</h4>
            <hr className="border bg-borderColor mb-5 mt-2" />
          </div>
          <form className="space-y-2">
            <Input labelName="Name" />
            <Input labelName="Email" />
            <Input labelName="Phone" />
            <Input labelName="Password" />
            <div className="pt-5">
              <Button secondary className="w-full">
                Sign In
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
