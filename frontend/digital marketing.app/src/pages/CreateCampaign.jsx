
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

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCampaign({
      ...campaign,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first!");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/campaigns",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            name: campaign.campaignName,
            platform: campaign.platform,
            budget: Number(campaign.budget),
            startDate: campaign.startDate,
            endDate: campaign.endDate,
            status: "Active"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Campaign creation failed");
      }

      alert("Campaign Created Successfully!");

      setCampaign({
        campaignName: "",
        platform: "",
        budget: "",
        startDate: "",
        endDate: ""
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
            <option value="LinkedIn">LinkedIn</option>
            <option value="Other">Other</option>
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

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Campaign"}
          </button>

        </form>
      </div>
    </>
  );
}

export default CreateCampaign;
