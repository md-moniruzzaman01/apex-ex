import { FC } from 'react';
import { modalType } from './config/types';
import CrossIcon from '@libs/custom icons/CrossIcon';

const Modal: FC<modalType> = ({
  setIsOpen,
  isOpen,
  children,
  header,
  size,
}) => {
  if (!isOpen) return null; // Only render if modal is open

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-40">
      <div
        className={`w-full ${
          size ? size : 'max-w-7xl'
        } transform overflow-hidden rounded-2xl bg-gray-700   py-7 px-5 text-left shadow-xl`}
      >
        <div className="flex justify-between items-center pb-5">
          <h2 className="text-3xl text-center font-semibold text-white">
            {header}
          </h2>
          <button className="cursor-pointer" onClick={() => setIsOpen(false)}>
            <CrossIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;
