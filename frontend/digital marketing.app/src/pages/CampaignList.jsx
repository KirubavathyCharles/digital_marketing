
import Navbar from "../components/Navbar";

function CampaignList() {

  const campaigns = [
    {
      id: 1,
      name: "Summer Sale",
      platform: "Instagram",
      budget: 10000,
      status: "Active"
    },
    {
      id: 2,
      name: "Product Promotion",
      platform: "Facebook",
      budget: 15000,
      status: "Completed"
    },
    {
      id: 3,
      name: "Brand Awareness",
      platform: "Google Ads",
      budget: 20000,
      status: "Active"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>Campaign List</h1>
        <p>View all marketing campaigns</p>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Campaign Name</th>
                <th>Platform</th>
                <th>Budget</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {campaigns.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.platform}</td>
                  <td>₹{item.budget}</td>
                  <td>
                    <span className={
                      item.status === "Active"
                        ? "status-active"
                        : "status-completed"
                    }>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default CampaignList;
