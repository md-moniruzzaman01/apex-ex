import OrderAdd from "../modules/Courier/Order Entry Pages/Order Add/OrderAdd";
import OrderDetails from "../modules/Courier/Order Entry Pages/Order Details/OrderDetails";
import OrderEdit from "../modules/Courier/Order Entry Pages/Order Edit/OrderEdit";
import OrderList from "../modules/Courier/Order Entry Pages/Order List/OrderList";

export const orderRoutes = [
  {
    path: "order-list",
    element: <OrderList />,
  },
  {
    path: "order-list/order-add",
    element: <OrderAdd />,
  },
  {
    path: "order-list/order-edit/:id",
    element: <OrderEdit />,
  },
  {
    path: "order-list/order-details/:id",
    element: <OrderDetails />,
  },
];
