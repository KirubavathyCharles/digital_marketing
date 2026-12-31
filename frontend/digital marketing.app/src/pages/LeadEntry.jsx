
import { useState } from "react";
import Navbar from "../components/Navbar";

function LeadEntry() {
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    source: "",
    requirement: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: lead.name,
            email: lead.email,
            phone: lead.phone,
            source: lead.source,
            notes: lead.requirement
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add lead");
      }

      alert("Lead Added Successfully!");

      setLead({
        name: "",
        email: "",
        phone: "",
        source: "",
        requirement: ""
      });

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Lead Entry</h1>
        <p>Add new customer leads</p>

        <form className="form-container" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            name="name"
            value={lead.name}
            onChange={handleChange}
            placeholder="Enter customer name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={lead.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={lead.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />

          <label>Source</label>
          <select
            name="source"
            value={lead.source}
            onChange={handleChange}
          >
            <option value="">Select Source</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="Website">Website</option>
            <option value="Google">Google</option>
            <option value="Referral">Referral</option>
            <option value="Other">Other</option>
          </select>

          <label>Requirement</label>
          <textarea
            name="requirement"
            value={lead.requirement}
            onChange={handleChange}
            placeholder="Enter customer requirement"
            rows="4"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Lead"}
          </button>
        </form>
      </div>
    </>
  );
}

export default LeadEntry;
