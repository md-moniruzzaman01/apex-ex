/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSearchParams } from 'react-router-dom';
import { SetStateAction, useEffect, useState } from 'react';
//intarnal
import { headerForUser, keys, tableLayout } from './config/constants';
import { authKey } from '../../../../shared/config/constaints';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';

import {
  useDeleteRecipientMutation,
  useGetRecipientQuery,
} from '../../../../redux/features/api/recipient';
import { showSwal } from '../../../../shared/Helpers/SwalShower';

import { WarningSwal } from '../../../../shared/Helpers/warningSwal';
import { constructQuery } from '../../../../shared/Helpers/constructQuery';
import ErrorShow from '@components/ErrorShow';
import HeaderWithFilter from '@components/HeaderWithFilter';
import CommonTable from '@components/CommonTable';
import Modal from '@components/Modal';
import Pagination from '@widgets/Pagination';


const RecipientList = () => {
  const user = { role: 'admin' };
  const token = getFromLocalStorage(authKey);
  // const user: any = getUser();

  const [isOpen, setIsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(50);
  const [searchParams] = useSearchParams();
  const [id, setId] = useState('');

  const query = constructQuery({
    searchParams,
    keys,
    page: currentPage,
    limit,
  });

  const {
    data: recipientData,
    isLoading,
    isError,
    error,
  } = useGetRecipientQuery({ token, query });

  const handleDetails = (id: SetStateAction<string>) => {
    setId(id);
    setIsOpen(true);
  };
  const singleData = recipientData?.data?.find((item: { id: string; }) => item?.id == id);
  console.log('recipient', singleData);
  const [deleteUser, { isLoading: deleteLoading }] =
    useDeleteRecipientMutation();

  useEffect(() => {
    if (recipientData?.data) {
      setTotalItems(recipientData?.meta?.total);
      setLimit(recipientData?.meta?.limit);
      setCurrentPage(recipientData?.meta?.page);
    }
  }, [recipientData]);

  const handleDelete = async (id: string) => {
    const result = await deleteUser({ token, id });
    showSwal(result);
  };

  if (isError) {
    return <ErrorShow error={error} />;
  }
  return (
    <div>
      <div className="bg-solidWhite dark:bg-shadeOfGray pt-5  px-5 rounded-md relative">
        <div>
          <HeaderWithFilter
            name="Recipient List"
            link={
              ['admin', 'super_admin'].includes(user?.role)
                ? 'recipient-add'
                : ''
            }
            btnName="Add Recipient"
            isFilter={false}
          />
        </div>
        <div>
          <div>
            <CommonTable
              modalFunction={(id: SetStateAction<string>) => handleDetails(id)}
              dataLayout={tableLayout}
              headerData={headerForUser}
              itemData={recipientData?.data}
              loading={isLoading || deleteLoading}
              deleteBtn
              deleteFn={(id: string) => WarningSwal({ handleDelete, id })}
              editPageLink={
                ['admin', 'super_admin'].includes(user?.role)
                  ? 'recipient-edit'
                  : ''
              }
              labelDeleteCondition={['admin', 'super_admin'].includes(
                user?.role
              )}
              labelEditCondition={['admin', 'super_admin'].includes(user?.role)}
            />
            <div className="absolute bottom-5  left-5 right-5">
              <Pagination
                currentPage={currentPage}
                limit={limit}
                setCurrentPage={setCurrentPage}
                totalItems={totalItems}
              />
            </div>
          </div>
        </div>
      </div>
      <Modal
        bgColor="yellow"
        header="Recipient Details"
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      >
        <div className="max-w-5xl mx-auto p-8 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg shadow-md p-6 flex flex-col items-center">
              <img
                src={singleData?.img}
                alt="Profile"
                className="w-32 h-32 rounded-full mb-4 border-4 border-gray-700 object-cover"
              />
              <h3 className="text-xl font-semibold text-gray-200 mb-2">
                {singleData?.recipientsName}
              </h3>
              <p className="text-gray-400">{singleData?.company}</p>
            </div>
            {/* Details Section */}
            <div className="col-span-2 bg-gray-800 rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Account No:
                    </span>
                    <span className="text-gray-200">
                      {singleData?.accountNo}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Address:
                    </span>
                    <span className="text-gray-200">{singleData?.address}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">City:</span>
                    <span className="text-gray-200">{singleData?.city}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Department:
                    </span>
                    <span className="text-gray-200">
                      {singleData?.department}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">Email:</span>
                    <span className="text-gray-200">{singleData?.email}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">Phone:</span>
                    <span className="text-gray-200">{singleData?.phone}</span>
                  </div>
                </div>

                {/* Address Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Country:
                    </span>
                    <span className="text-gray-200">{singleData?.country}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Zip Code:
                    </span>
                    <span className="text-gray-200">{singleData?.zipCode}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Postal Code:
                    </span>
                    <span className="text-gray-200">
                      {singleData?.postalCode}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Created At:
                    </span>
                    <span className="text-gray-200">
                      {new Date(singleData?.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-gray-300">
                      Company:
                    </span>
                    <span className="text-gray-200">{singleData?.company}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default RecipientList;
