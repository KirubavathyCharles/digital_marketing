
import Navbar from "../components/Navbar";

function Reports() {

  const reports = [
    {
      id: 1,
      campaign: "Summer Sale",
      budget: 10000,
      leads: 120,
      conversions: 35
    },
    {
      id: 2,
      campaign: "Product Promotion",
      budget: 15000,
      leads: 150,
      conversions: 40
    },
    {
      id: 3,
      campaign: "Brand Awareness",
      budget: 20000,
      leads: 80,
      conversions: 10
    }
  ];

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>Reports</h1>
        <p>View campaign performance reports</p>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Campaign</th>
                <th>Budget</th>
                <th>Leads</th>
                <th>Conversions</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report) => (
                <tr key={report.id}>
                  <td>{report.campaign}</td>
                  <td>₹{report.budget}</td>
                  <td>{report.leads}</td>
                  <td>{report.conversions}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Reports;
