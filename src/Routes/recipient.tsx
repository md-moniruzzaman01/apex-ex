import RecipientAdd from "../modules/Courier/Recipient Pages/Recipient Add/RecipientAdd";
import RecipientEdit from "../modules/Courier/Recipient Pages/Recipient Edit/RecipientEdit";
import RecipientList from "../modules/Courier/Recipient Pages/Recipient List/RecipientList";

export const recipientRoutes = [
  {
    path: "recipients",
    element: <RecipientList />,
  },
  {
    path: "recipients/recipient-add",
    element: <RecipientAdd />,
  },
  {
    path: "recipients/recipient-edit/:id",
    element: <RecipientEdit />,
  },
];
