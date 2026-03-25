/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import loginImg from '../../../assets/logInBg.jpg';
import { useUseLoginMutation } from '../../../redux/features/api/Authentication/authentication';
import { authKey, refreshToken } from '../../../shared/config/constaints';
import {
  getFromLocalStorage,
  setToLocalStorage,
} from '../../../shared/Helpers/local_storage';

import { showSwal } from '../../../shared/Helpers/SwalShower';
import { useNavigate } from 'react-router-dom';
import InputWithValueLogin from '../../../common/components/InputWithValueLogIn';
import Button from '@components/Button';

const LoginPage = () => {
  const token = getFromLocalStorage(authKey);
  const [createLogin, { isLoading }] = useUseLoginMutation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const result: any = await createLogin({ fullData: formData, token });
    console.log(result);
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      setToLocalStorage(authKey, result?.data?.data?.accessToken);
      setToLocalStorage(refreshToken, result?.data?.data?.refreshToken);
      navigate('/');
    }
  };

  return (
    <div className="relative h-screen">
      <img
        className="absolute inset-0 object-cover w-full h-full"
        src={loginImg}
        alt="Login Background"
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-black bg-opacity-50 p-12 rounded-lg shadow-xl w-full max-w-lg">
          <form onSubmit={handleSubmit} className="space-y-8">
            <h1 className="font-bold text-3xl text-center text-white">
              LogIn Here
            </h1>
            <div className="space-y-6">
              <InputWithValueLogin
                required
                onChange={handleInputChange}
                inputName="email"
                labelName="Email"
              />
              <InputWithValueLogin
                required
                onChange={handleInputChange}
                inputName="password"
                labelName="Password"
                inputType="password"
              />
            </div>
            <div>
              <Button
                className=" bg-orange-500 hover:bg-gray-800 text-white w-full rounded-xl py-2"
                loading={isLoading}
              >
                Sign In
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
