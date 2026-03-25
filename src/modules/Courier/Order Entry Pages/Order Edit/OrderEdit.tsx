/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import HeaderWithCrossBtn from '../../../../common/components/HeaderWithCrossBtn/HeaderWithCrossBtn';
import InputWithValue from '../../../../common/components/InputWithValue';
import { getFromLocalStorage } from '../../../../shared/Helpers/local_storage';
import { authKey } from '../../../../shared/config/constaints';

import { showSwal } from '../../../../shared/Helpers/SwalShower';
import { useNavigate, useParams } from 'react-router-dom';
import {
  chargesInitialData,
  chargesInputs,
  courierInitialData,
  courierInputs,
  expendituresInitialData,
  expendituresInputs,
  originInitialData,
  originInputs,
  recipientInitialData,
  recipientInputs,
  senderInitialData,
  sendersInputs,
} from './config/constants';
import SearchFilterInputForBranch from './partials/Search Filter Input/SearchFilterInputForBranch';
import {
  useEditOrderMutation,
  useGetOrdersQuery,
} from '../../../../redux/features/api/order';
import Button from '@components/Button';

const OrderEdit = () => {
  const token = getFromLocalStorage(authKey);
  const navigate = useNavigate();
  const { id }: any = useParams();
  const { data } = useGetOrdersQuery({ token, id });
  // const { data:singleData } = useGetSingleOrderQuery({ token, id });
  const singleData = data?.data?.find(
    (customer: any) => customer.id === parseInt(id)
  );
  const [companyName, setCompanyName] = useState('');
  const [company, setCompany] = useState('');
  const [destination, setDestination] = useState('');
  const [parcelType, setParcelType] = useState('');
  const [totalChargeableWeight, setTotalChargeableWeight] = useState('');
  const [charges, setCharges] = useState('');
  // const [powerId, setPowerId] = useState([]);

  const [editOrder, { isLoading }] = useEditOrderMutation();

  const [formData, setFormData] = useState(senderInitialData);
  const [formDataTwo, setFormDataTwo] = useState(originInitialData);
  const [formDataThree, setFormDataThree] = useState(recipientInitialData);
  const [formDataFour, setFormDataFour] = useState(courierInitialData);
  const [formDataFive, setFormDataFive] = useState(chargesInitialData);
  const [formDataSix, setFormDataSix] = useState(expendituresInitialData);
  const handleInputChange = (e: any, setData: any) => {
    setData({ ...formData, [e.target.name]: e.target.value });
  };
  console.log('world', singleData);
  useEffect(() => {
    if (singleData) {
      setFormData({
        accountNo: singleData?.sender?.accountNo || senderInitialData.accountNo,
        name: singleData?.sender?.name || senderInitialData.name,
        email: singleData?.sender?.email || senderInitialData.email,
        phone: singleData?.sender?.phone || senderInitialData.phone,
        address: singleData?.sender?.address || senderInitialData.address,
        zipCode: singleData?.sender?.zipCode || senderInitialData.zipCode,
        city: singleData?.sender?.city || senderInitialData.city,
        country: singleData?.sender?.country || senderInitialData.country,
      });
      setFormDataTwo({
        hwab: singleData?.origin?.hwab || originInitialData.hwab,
        origin: singleData?.origin?.origin || originInitialData.origin,
        destinationCityCode:
          singleData?.origin?.destinationCityCode ||
          originInitialData.destinationCityCode,
      });
      setFormDataThree({
        accountNo:
          singleData?.recipient?.accountNo || recipientInitialData.accountNo,
        recipientName:
          singleData?.recipient?.recipientName ||
          recipientInitialData.recipientName,
        email: singleData?.recipient?.email || recipientInitialData.email,
        phone: singleData?.recipient?.phone || recipientInitialData.phone,
        address: singleData?.recipient?.address || recipientInitialData.address,
        dept: singleData?.recipient?.dept || recipientInitialData.dept,
        city: singleData?.recipient?.city || recipientInitialData.city,
        country: singleData?.recipient?.country || recipientInitialData.country,
        state: singleData?.recipient?.state || recipientInitialData.state,
        zipCode: singleData?.recipient?.zipCode || recipientInitialData.zipCode,
      });

      setFormDataFour({
        noOfPcs: singleData?.courier?.noOfPcs || courierInitialData.noOfPcs,
        totalWeight:
          singleData?.courier?.totalWeight || courierInitialData.totalWeight,
        descriptionOfGoods:
          singleData?.courier?.descriptionOfGoods ||
          courierInitialData.descriptionOfGoods,
        dimensionInCm:
          singleData?.courier?.dimensionInCm ||
          courierInitialData.dimensionInCm,
        totalVolumeWeight:
          singleData?.courier?.totalVolumeWeight ||
          courierInitialData.totalVolumeWeight,
      });

      setFormDataFive({
        inUSD: singleData?.charges?.inUSD || chargesInitialData.inUSD,
        vat: singleData?.charges?.vat || chargesInitialData.vat,
        totalUSD: singleData?.charges?.totalUSD || chargesInitialData.totalUSD,
        fsc: singleData?.charges?.fsc || chargesInitialData.fsc,
        total: singleData?.charges?.total || chargesInitialData.total,
        value: singleData?.charges?.value || chargesInitialData.value,
      });
      setFormDataSix({
        pickUpCost:
          singleData?.expenditures?.pickUpCost ||
          expendituresInitialData.pickUpCost,
        desOrCost:
          singleData?.expenditures?.desOrCost ||
          expendituresInitialData.desOrCost,
        others:
          singleData?.expenditures?.others || expendituresInitialData.others,
        tOrCost:
          singleData?.expenditures?.tOrCost || expendituresInitialData.tOrCost,
        conventionRate:
          singleData?.expenditures?.conventionRate ||
          expendituresInitialData.conventionRate,
        inBdt: singleData?.expenditures?.inBdt || expendituresInitialData.inBdt,
        cOrShipper:
          singleData?.expenditures?.cOrShipper ||
          expendituresInitialData.cOrShipper,
        cOrShipperInBdt:
          singleData?.expenditures?.cOrShipperInBdt ||
          expendituresInitialData.cOrShipperInBdt,

        profit:
          singleData?.expenditures?.profit || expendituresInitialData.profit,
        date: singleData?.expenditures?.date || expendituresInitialData.date,
        time: singleData?.expenditures?.time || expendituresInitialData.time,
      });
    }
  }, [singleData]);

  const handleClear = () => {
    setFormData(senderInitialData);
    // setBranchId("");
    // setPowerId([]);
  };

  const handleSubmit = async () => {
    const fullData = {
      ...formData,
      ...formDataTwo,
      ...formDataThree,
      ...formDataFour,
      ...formDataFive,
      ...formDataSix,
      profileImage: '',
    };
    const result = await editOrder({
      token,
      fullData,
    });
    const isSwalTrue = showSwal(result);
    if (isSwalTrue) {
      handleClear();
      navigate('/users');
    }
  };
  return (
    <div className="flex items-center ">
      <div className="w-full  mx-auto bg-background dark:bg-shadeOfGray rounded-md p-8 ">
        <HeaderWithCrossBtn name="Order Entry Form" />
        {/* senders info  */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Sender Information:
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={companyName}
              filterName="sendersId"
              labelName="Company Name"
              setData={setCompanyName}
            />
            {sendersInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                value={formData[item?.name as keyof typeof senderInitialData]}
                onChange={e => handleInputChange(e, setFormData)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
          </div>
        </div>
        {/*  Origin/Destination */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Origin/Destination:
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {originInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                value={
                  formDataTwo[item?.name as keyof typeof originInitialData]
                }
                onChange={e => handleInputChange(e, setFormDataTwo)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}

            <SearchFilterInputForBranch
              data={destination}
              filterName="sendersId"
              labelName="Destination"
              setData={setDestination}
            />
          </div>
        </div>
        {/*  Recipient Information */}
        <div>
          <h4 className="text-primary text-sm py-5">
            Recipient Information
          </h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={company}
              filterName="sendersId"
              labelName="Company"
              setData={setCompany}
            />
            {recipientInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                value={
                  formDataThree[item?.name as keyof typeof recipientInitialData]
                }
                onChange={e => handleInputChange(e, setFormDataThree)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
          </div>
        </div>
        {/*  Courier Details */}
        <div>
          <h4 className="text-primary text-sm py-5">Courier Details:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            <SearchFilterInputForBranch
              data={parcelType}
              filterName="sendersId"
              labelName="Parcel Type"
              setData={setParcelType}
            />
            {courierInputs?.map((item, index) => (
              <InputWithValue
                value={
                  formDataFour[item?.name as keyof typeof courierInitialData]
                }
                key={index}
                onChange={e => handleInputChange(e, setFormDataFour)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
            <SearchFilterInputForBranch
              data={totalChargeableWeight}
              filterName="sendersId"
              labelName="Total Chargeable Weight"
              setData={setTotalChargeableWeight}
            />
          </div>
        </div>
        {/*  charges  */}
        <div>
          <h4 className="text-primary text-sm py-5">Charges:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {chargesInputs?.map((item, index) => (
              <InputWithValue
                value={
                  formDataFive[item?.name as keyof typeof chargesInitialData]
                }
                key={index}
                onChange={e => handleInputChange(e, setFormDataFive)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
            <SearchFilterInputForBranch
              data={charges}
              filterName="sendersId"
              labelName="Charges"
              setData={setCharges}
            />
          </div>
        </div>
        {/*  Expenditures  */}
        <div>
          <h4 className="text-primary text-sm py-5">Expenditures:</h4>
          <div className="grid grid-cols-4 gap-4 pb-5 ">
            {expendituresInputs?.map((item, index) => (
              <InputWithValue
                key={index}
                value={
                  formDataSix[
                    item?.name as keyof typeof expendituresInitialData
                  ]
                }
                onChange={e => handleInputChange(e, setFormDataSix)}
                labelName={item?.label}
                inputName={item?.name}
                required={item?.required}
                className="bg-gray-200 text-solidBlack"
                inputType={item?.type}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-20 items-center pt-8">
          <Button
            onClick={handleClear}
            dangerBgTransparent
            sizeClass="px-8 py-2"
            className="!text-red-600  rounded-lg"
          >
            Cancel
          </Button>
          <Button
            loading={isLoading}
            onClick={handleSubmit}
            secondary
            sizeClass="px-8 py-2"
            className="dark:bg-primary"
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderEdit;
