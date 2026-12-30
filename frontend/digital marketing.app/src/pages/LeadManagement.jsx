
import { useState } from "react";
import Navbar from "../components/Navbar";

function LeadManagement() {

  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "Arun",
      email: "arun@gmail.com",
      status: "New",
      employee: "Admin"
    },
    {
      id: 2,
      name: "Priya",
      email: "priya@gmail.com",
      status: "Contacted",
      employee: "Employee 1"
    },
    {
      id: 3,
      name: "Kumar",
      email: "kumar@gmail.com",
      status: "Converted",
      employee: "Employee 2"
    }
  ]);

  const updateStatus = (id, status) => {
    setLeads(
      leads.map((lead) =>
        lead.id === id
          ? { ...lead, status }
          : lead
      )
    );
  };

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>Lead Management</h1>
        <p>Manage and track customer leads</p>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Assigned Employee</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>

                  <td>{lead.name}</td>
                  <td>{lead.email}</td>

                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus(lead.id, e.target.value)
                      }
                    >
                      <option>New</option>
                      <option>Contacted</option>
                      <option>Interested</option>
                      <option>Converted</option>
                      <option>Lost</option>
                    </select>
                  </td>

                  <td>{lead.employee}</td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default LeadManagement;
