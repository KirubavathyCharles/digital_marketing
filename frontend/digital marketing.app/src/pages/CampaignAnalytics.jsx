import Navbar from "../components/Navbar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function CampaignAnalytics() {

  const data = [
    {
      campaign: "Instagram",
      reach: 5000,
      clicks: 1200
    },
    {
      campaign: "Facebook",
      reach: 7000,
      clicks: 2000
    },
    {
      campaign: "Google Ads",
      reach: 9000,
      clicks: 3500
    },
    {
      campaign: "YouTube",
      reach: 6000,
      clicks: 1800
    }
  ];

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>Campaign Analytics</h1>
        <p>Analyze your marketing campaign performance</p>

        <div className="chart-container">

          <h3>Campaign Reach and Clicks</h3>

          <ResponsiveContainer width="100%" height={350}>

            <BarChart data={data}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="campaign" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="reach" fill="#2563eb" />

              <Bar dataKey="clicks" fill="#16a34a" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>
    </>
  );
}

export default CampaignAnalytics;
