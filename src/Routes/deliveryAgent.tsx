import DeliveryAgentAdd from "../modules/Courier/Delivery Agent Pages/Delivery Agent Add/DeliveryAgentAdd";
import DeliveryAgentList from "../modules/Courier/Delivery Agent Pages/Delivery Agent List/DeliveryAgentList";
import DeliveryAgentEdit from "../modules/Courier/Delivery Agent Pages/Delivery Edit/DeliveryAgentEdit";

export const deliveryAgentRoutes = [
  {
    path: "delivery-agents",
    element: <DeliveryAgentList />,
  },
  {
    path: "delivery-agents/delivery-agent-add",
    element: <DeliveryAgentAdd />,
  },
  {
    path: "delivery-agents/delivery-agent-edit/:id",
    element: <DeliveryAgentEdit />,
  },
];
