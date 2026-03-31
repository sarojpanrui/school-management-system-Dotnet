import * as React from "react";
import { BarChart } from "@mui/x-charts";
import { UserContext } from "../Context/UserContext";

export default function MonthlyAdmissionChart() {
  const userContext = React.useContext(UserContext);
  const { users } = userContext!;

  if (!users) return <p>Loading...</p>;

  const monthlyCount: Record<string, number> = {};

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  months.forEach((m) => (monthlyCount[m] = 0));

  users.forEach((u) => {
    const date = new Date(u.joinDate);
    const monthName = months[date.getMonth()];
    monthlyCount[monthName]++;
  });

  const xData = months;
  const yData = months.map((m) => monthlyCount[m]);

  return (
    <BarChart
      width={700}
      height={350}
      xAxis={[{ scaleType: "band", data: xData }]}
      series={[{ data: yData, label: "Admissions" }]}
    />
  );
}