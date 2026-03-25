import WelcomeDashboard from "@modules/Dashboards/Dashboard Welcome/WelcomeDashboard";
import MainDashboard from "@modules/Dashboards/Main Dashboard/MainDashboard";

export const dashboardRoutes = [
  {
    path: "dashboard",
    element: <MainDashboard />,
  },
  {
    path: "/admin",
    element: <WelcomeDashboard />,
  },
];
