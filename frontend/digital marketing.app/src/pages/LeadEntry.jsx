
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

  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(lead);
    alert("Lead Added Successfully!");

    setLead({
      name: "",
      email: "",
      phone: "",
      source: "",
      requirement: ""
    });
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
            <option value="Google Ads">Google Ads</option>
          </select>

          <label>Requirement</label>
          <textarea
            name="requirement"
            value={lead.requirement}
            onChange={handleChange}
            placeholder="Enter customer requirement"
            rows="4"
          />

          <button type="submit">
            Add Lead
          </button>

        </form>

      </div>
    </>
  );
}

export default LeadEntry;
