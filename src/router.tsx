import { createBrowserRouter } from 'react-router-dom';
import Layout from './Layout/Layout';

import Error from './modules/Others Pages/Error/Error';
import LoginPage from './modules/auth/LoginPage';
import RegisterPage from './modules/Others Pages/RegisterPage';

import PrivateRoute from './PrivateRoute/PrivateRoute';
import { customerRoutes } from './Routes/customer';
import { recipientRoutes } from './Routes/recipient';
import { deliveryAgentRoutes } from './Routes/deliveryAgent';
import { orderRoutes } from './Routes/order';
import { updateTrackingRoutes } from './Routes/updateTracking';
import { settingsRoutes } from './Routes/settings';
import CheckStatus from './modules/Global Pages/Check Status/CheckStatus';
import { dashboardRoutes } from './Routes/dashboard';
import { globalRoutes } from './Routes/global';
import NotFoundPage from '@modules/Others Pages/NotFound';
import MaintenancePage from '@modules/Others Pages/Maintenance';
import { ppsRoutes } from './Routes/pps';

const maintenanceMode = false; 

export const router = createBrowserRouter(
  maintenanceMode
    ? [
        {
          path: "*",
          element: <MaintenancePage />,
        },
      ]
    : [
        {
          path: "/",
          element: <CheckStatus />,
        },
        {
          path: "/admin",
          element: (
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          ),
          errorElement: <Error />,
          children: [
            ...dashboardRoutes,
            ...customerRoutes,
            ...recipientRoutes,
            ...deliveryAgentRoutes,
            ...orderRoutes,
            ...updateTrackingRoutes,
            ...ppsRoutes,
            ...settingsRoutes,
          ],
        },
        // login & register pages
        {
          path: "/login",
          element: <LoginPage />,
        },
        {
          path: "/register",
          element: <RegisterPage />,
        },
        ...globalRoutes,
        {
          path: "*",
          element: <NotFoundPage />,
        },
      ]
);
