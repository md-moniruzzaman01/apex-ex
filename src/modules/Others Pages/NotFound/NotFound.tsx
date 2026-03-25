import { useNavigate } from 'react-router-dom';
import Button from '@components/Button';
import errorImage from "../../../assets/error.png"

const NotFoundPage = () => {
  const navigate = useNavigate();


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-10">
      <div className="text-center">
        <h1 className="text-[6rem] font-bold mb-2">404</h1>
        <h4 className="text-2xl font-semibold mb-2">Page Not Found ⚠️</h4>
        <p className="text-gray-500 mb-6">
          We couldn't find the page you are looking for
        </p>
        <Button
          primary
          onClick={() => navigate('/admin')}
          className=" bg-blue-700/80 text-white"
        >
          Back to home
        </Button>
        <div className="mt-6">
          <img
            src={errorImage}
            alt="Page Not Found"
            className="mx-auto h-96 w-96"
          />
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
