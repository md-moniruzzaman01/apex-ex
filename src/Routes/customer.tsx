import CustomerAdd from '../modules/Customer Pages/Customer Add/CustomerAdd';
import CustomerList from '../modules/Customer Pages/Customer List/CustomerList';
import ProfileEdit from '../modules/Customer Pages/ProfileEdit';
import ProfilePage from '../modules/Customer Pages/ProfilePage';

import CustomerEdit from '../modules/Customer Pages/Customer Edit/CustomerEdit';

export const customerRoutes = [
  {
    path: 'profile',
    element: <ProfilePage />,
  },
  {
    path: 'profile/profile-edit',
    element: <ProfileEdit />,
  },
  {
    path: 'customers',
    element: <CustomerList />,
  },
  {
    path: 'customers/customer-add',
    element: <CustomerAdd />,
  },
  {
    path: 'customers/customer-edit/:id',
    element: <CustomerEdit />,
  },
  // {
  //   path: "customers/customer-details/:id",
  //   element: <CustomerDetails />,
  // },
];
