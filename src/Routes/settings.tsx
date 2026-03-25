import EditProfile from "@modules/System-tools/Account-settings/EditProfile";
import SettingPage from "../modules/Others Pages/SettingPage";

export const settingsRoutes = [
  {
    path: "change-password",
    element: <SettingPage />,
  },
  {
    path: "account-settings",
    element: <EditProfile />,
  },
];
