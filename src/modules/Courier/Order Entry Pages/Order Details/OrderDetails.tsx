/* eslint-disable @typescript-eslint/no-explicit-any */
import { useParams } from 'react-router-dom';
import LoadingPage from '../../../../common/components/LoadingPage/LoadingPage';
import { useGetOrdersQuery } from '../../../../redux/features/api/order';
import { authKey } from '../../../../shared/config/constaints';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';
import ErrorShow from '@components/ErrorShow';

const OrderDetails = () => {
  const token = getFromLocalStorage(authKey);
  const { id }: any = useParams();
  const { data, isLoading, isError, error } = useGetOrdersQuery({ token, id });
  // const { data:singleData } = useGetSingleOrderQuery({ token, id });
  const singleData = data?.data?.find(
    (customer: any) => customer.id === parseInt(id)
  );
  console.log(singleData);
  if (isLoading) {
    return <LoadingPage />;
  }
  if (isError) {
    return <ErrorShow error={error} />;
  }
  return (
    <div className="  rounded-lg min-h-screen p-6">
      {/* Header */}
      <div className="bg-background shadow-md rounded-lg p-4 mb-6 flex justify-between items-center dark:bg-shadeOfGray">
        <h1 className="text-2xl font-bold text-primary  ">
          Order ID: {id}
        </h1>
        <div className="text-sm text-gray-500 ">
          <p>Created: {singleData?.createdAt.slice(0, 10)}</p>
          <p>Updated: {singleData?.updatedAt?.slice(0, 10)}</p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 ">
        {/* Charges Card */}
        <div className="bg-background shadow-md rounded-lg p-4 dark:bg-shadeOfGray">
          <h2 className="text-lg font-semibold text-primary mb-3">
            Charges
          </h2>
          <ul className="space-y-2 dark:text-solidWhite">
            <li>
              <strong>FSC:</strong> {singleData?.charges.fsc}
            </li>
            <li>
              <strong>In USD:</strong> {singleData?.charges.inUSD}
            </li>
            <li>
              <strong>Total:</strong> {singleData?.charges.total}
            </li>
            <li>
              <strong>Total (USD):</strong> {singleData?.charges.totalUSD}
            </li>
            <li>
              <strong>VAT:</strong> {singleData?.charges.vat}
            </li>
          </ul>
        </div>

        {/* Courier Card */}
        <div className="bg-background shadow-md rounded-lg p-4 dark:bg-shadeOfGray">
          <h2 className="text-lg font-semibold text-primary mb-3">
            Courier
          </h2>
          <ul className="space-y-2 dark:text-solidWhite">
            <li>
              <strong>Description of Goods:</strong>{' '}
              {singleData?.courier.descriptionOfGoods}
            </li>
            <li>
              <strong>Dimension (cm):</strong>{' '}
              {singleData?.courier.dimensionInCm}
            </li>
            <li>
              <strong>No. of Pieces:</strong> {singleData?.courier.noOfPcs}
            </li>
            <li>
              <strong>Total Weight:</strong> {singleData?.courier.totalWeight}
            </li>
            <li>
              <strong>Volume Weight:</strong>{' '}
              {singleData?.courier.totalVolumeWeight}
            </li>
          </ul>
        </div>

        {/* Expenditures Card */}
        <div className="bg-background shadow-md rounded-lg p-4 dark:bg-shadeOfGray">
          <h2 className="text-lg font-semibold text-primary mb-3">
            Expenditures
          </h2>
          <ul className="space-y-2 dark:text-solidWhite">
            <li>
              <strong>Convention Rate:</strong>{' '}
              {singleData?.expenditures.conventionRate}
            </li>
            <li>
              <strong>Date:</strong> {singleData?.expenditures.date}
            </li>
            <li>
              <strong>Pick-Up Cost:</strong>{' '}
              {singleData?.expenditures.pickUpCost}
            </li>
            <li>
              <strong>Other Costs:</strong> {singleData?.expenditures.others}
            </li>
            <li>
              <strong>Total Cost:</strong> {singleData?.expenditures.tOrCost}
            </li>
            <li>
              <strong>Profit:</strong> {singleData?.expenditures.profit}
            </li>
          </ul>
        </div>

        {/* Sender Card */}
        <div className="bg-background shadow-md rounded-lg p-4 dark:bg-shadeOfGray">
          <h2 className="text-lg font-semibold text-primary mb-3">
            Sender
          </h2>
          <ul className="space-y-2 dark:text-solidWhite">
            <li>
              <strong>Name:</strong> {singleData?.sender.name}
            </li>
            <li>
              <strong>Email:</strong> {singleData?.sender.email}
            </li>
            <li>
              <strong>Phone:</strong> {singleData?.sender.phone}
            </li>
            <li>
              <strong>Address:</strong> {singleData?.sender.address}
            </li>
            <li>
              <strong>City:</strong> {singleData?.sender.city}
            </li>
            <li>
              <strong>Country:</strong> {singleData?.sender.country}
            </li>
          </ul>
        </div>

        {/* Recipient Card */}
        <div className="bg-background shadow-md rounded-lg p-4 dark:bg-shadeOfGray">
          <h2 className="text-lg font-semibold text-primary mb-3">
            Recipient
          </h2>
          <ul className="space-y-2 dark:text-solidWhite">
            <li>
              <strong>Name:</strong> {singleData?.recipient.recipientName}
            </li>
            <li>
              <strong>Email:</strong> {singleData?.recipient.email}
            </li>
            <li>
              <strong>Phone:</strong> {singleData?.recipient.phone}
            </li>
            <li>
              <strong>Address:</strong> {singleData?.recipient.address}
            </li>
            <li>
              <strong>City:</strong> {singleData?.recipient.city}
            </li>
            <li>
              <strong>Country:</strong> {singleData?.recipient.country}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
