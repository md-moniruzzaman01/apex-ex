/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Chart = (dashboardData: any) => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        align: "end" as const,
      },
      title: {
        display: true,
        position: "top" as const,
        text: "Inventory",
        align: "start" as const,
        font: {
          size: 20,
        },
        padding: {
          top: 20,
          left: 10,
        },
      },
    },
  };
  //   const options = {
  //     responsive: true,
  //     plugins: {
  //       legend: {
  //         position: "top" as const,
  //       },
  //       title: {
  //         display: true,
  //         text: "Inventory",
  //         position: "bottom" as const,
  //         align: "start",
  //         font: {
  //           size: 16,
  //         },
  //         padding: {
  //           top: 10,
  //           left: 10,
  //         },
  //       },
  //     },
  //   };

  const labels = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Available Part",
        data: [dashboardData?.data?.availablePart?._sum?.availableQty],
        backgroundColor: "rgba(255, 159, 64, 1)", // Vibrant orange
      },
      {
        label: "Close Order",
        data: [dashboardData?.data?.closeOrder],
        backgroundColor: "rgba(34, 197, 94, 1)", // Bright green
      },
      {
        label: "Open Order",
        data: [dashboardData?.data?.openOrder],
        backgroundColor: "rgba(54, 162, 235, 1)", // Soft blue
      },
      {
        label: "Loan Part",
        data: [dashboardData?.data?.partCount],
        backgroundColor: "rgba(102, 16, 242, 1)", // Deep purple
      },
      {
        label: "Total Loan",
        data: [dashboardData?.data?.totalLoan?._sum?.sell],
        backgroundColor: "rgba(255, 99, 132, 1)", // Soft pinkish-red
      },
    ],
  };

  return <Bar options={options} data={data} />;
};

export default Chart;
