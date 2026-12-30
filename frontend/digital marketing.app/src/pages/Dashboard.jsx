
import Navbar from "../components/Navbar";
import "../App.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Dashboard</h1>

        <p>
          Welcome to Digital Marketing Management System
        </p>

        <div className="dashboard-cards">

          <div className="card">
            <h3>Total Campaigns</h3>
            <h1>25</h1>
          </div>

          <div className="card">
            <h3>Active Campaigns</h3>
            <h1>12</h1>
          </div>

          <div className="card">
            <h3>Total Leads</h3>
            <h1>350</h1>
          </div>

          <div className="card">
            <h3>Conversions</h3>
            <h1>85</h1>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;

