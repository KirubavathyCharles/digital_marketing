
import { useState } from "react";
import Navbar from "../components/Navbar";

function CreateCampaign() {

  const [campaign, setCampaign] = useState({
    campaignName: "",
    platform: "",
    budget: "",
    startDate: "",
    endDate: ""
  });

  const handleChange = (e) => {
    setCampaign({
      ...campaign,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(campaign);
    alert("Campaign Created Successfully!");

    setCampaign({
      campaignName: "",
      platform: "",
      budget: "",
      startDate: "",
      endDate: ""
    });
  };

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>Create Campaign</h1>
        <p>Enter your marketing campaign details</p>

        <form className="form-container" onSubmit={handleSubmit}>

          <label>Campaign Name</label>
          <input
            type="text"
            name="campaignName"
            value={campaign.campaignName}
            onChange={handleChange}
            placeholder="Enter campaign name"
            required
          />

          <label>Platform</label>
          <select
            name="platform"
            value={campaign.platform}
            onChange={handleChange}
            required
          >
            <option value="">Select Platform</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="Google Ads">Google Ads</option>
            <option value="YouTube">YouTube</option>
          </select>

          <label>Budget</label>
          <input
            type="number"
            name="budget"
            value={campaign.budget}
            onChange={handleChange}
            placeholder="Enter budget"
            min="0"
            required
          />

          <label>Start Date</label>
          <input
            type="date"
            name="startDate"
            value={campaign.startDate}
            onChange={handleChange}
            required
          />

          <label>End Date</label>
          <input
            type="date"
            name="endDate"
            value={campaign.endDate}
            onChange={handleChange}
            min={campaign.startDate || undefined}
            required
          />

          <button type="submit">
            Create Campaign
          </button>

        </form>

      </div>
    </>
  );
}

export default CreateCampaign;
