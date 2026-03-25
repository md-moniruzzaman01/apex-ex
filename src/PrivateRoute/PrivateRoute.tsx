/* eslint-disable @typescript-eslint/no-explicit-any */
import { Navigate, useLocation } from "react-router-dom";
import { PrivateRouteProps } from "./config/types";
import LoadingPage from "../common/components/LoadingPage/LoadingPage";
// import { getFromLocalStorage } from '../shared/Helpers/local_storage';
// import { authKey } from '../shared/config/constaints';
// import { useGetSingleUserQuery } from '../redux/features/api/Others/user';
// import { getUser } from '../shared/Helpers/jwt';
// import { useEffect, useState } from 'react';
// import swal from 'sweetalert';

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  // const token = getFromLocalStorage(authKey);
  // const [id, setId] = useState('');
  // const userInfo:
  //   | {
  //       id: string;
  //       role: string;
  //       powers: number[];
  //       email: string;
  //     }
  //   | any = getUser();
  // const { data: singleUser, isLoading } = useGetSingleUserQuery({
  //   token,
  //   id,
  // });
  const singleUser = true;
  const isLoading = false;

  // useEffect(() => {
  //   if (token) {
  //     setId(userInfo?.id);
  //   }
  // }, [token, userInfo?.id]);

  const location = useLocation();

  // const unauthorizedRoutes = [
  //   '/warehouse/warehouse-add',
  //   '/pod/pod-edit/:id',
  //   '/event-list/event-edit/:id',
  //   '/users/user-edit/:id',
  //   '/users/user-add',
  // ];

  // const isUnauthorized =
  //   !['super_admin', 'admin'].includes(userInfo?.role) &&
  //   unauthorizedRoutes.some(route => matchPath(route, location.pathname));

  // if (isUnauthorized) {
  //   swal({
  //     title: 'Access Denied',
  //     text: 'You do not have the required permissions to access this page.',
  //     icon: 'error',
  //     buttons: {
  //       confirm: {
  //         text: 'Go Back',
  //         className: 'swal-button--confirm',
  //       },
  //     },
  //   }).then(() => {
  //     window.history.back();
  //   });
  //   return null;
  // }

  if (isLoading) {
    return <LoadingPage fullPage />;
  }

  if (singleUser) {
    return children;
  }

  return <Navigate state={location.pathname} to="/login" />;
};

export default PrivateRoute;
