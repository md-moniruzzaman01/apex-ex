/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

//intarnal
import { headerForUser, keys, tableLayout } from './config/constants';
import { authKey } from '../../../../shared/config/constaints';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';

import { constructQuery } from '../../../../shared/Helpers/constructQuery';
import {
  useDeleteOrderMutation,
  useGetOrdersQuery,
} from '../../../../redux/features/api/order';
import { showSwal } from '../../../../shared/Helpers/SwalShower';
import { WarningSwal } from '../../../../shared/Helpers/warningSwal';

import CommonTable from '@components/CommonTable';
import Pagination from '@widgets/Pagination';
import ErrorShow from '@components/ErrorShow';
import HeaderWithFilter from '@components/HeaderWithFilter';


const OrderList = () => {
  const user = { role: 'admin' };
  const token = getFromLocalStorage(authKey);
  // const user: any = getUser();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(50);
  const [searchParams] = useSearchParams();

  const query = constructQuery({
    searchParams,
    keys,
    page: currentPage,
    limit,
  });

  const {
    data: orderData,
    isLoading,
    isError,
    error,
  } = useGetOrdersQuery({ token, query });
  console.log(orderData);
  const [deleteOrder, { isLoading: deleteLoading }] = useDeleteOrderMutation();

  useEffect(() => {
    if (orderData?.data) {
      setTotalItems(orderData?.meta?.total);
      setLimit(orderData?.meta?.limit);
      setCurrentPage(orderData?.meta?.page);
    }
  }, [orderData]);

  const handleDelete = async (id: string) => {
    const result = await deleteOrder({ token, id });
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
            name="Order List"
            link={
              ['admin', 'super_admin'].includes(user?.role) ? 'order-add' : ''
            }
            btnName="Add New  Order "
            isFilter={false}
          />
        </div>
        <div>
          <div>
            <CommonTable
              dataLayout={tableLayout}
              headerData={headerForUser}
              itemData={orderData?.data}
              loading={isLoading || deleteLoading}
              link="order-details"
              deleteBtn
              deleteFn={(id: string) => WarningSwal({ handleDelete, id })}
              editPageLink={
                ['admin', 'super_admin'].includes(user?.role)
                  ? 'order-edit'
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
    </div>
  );
};

export default OrderList;
