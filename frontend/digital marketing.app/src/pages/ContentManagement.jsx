
import { useState } from "react";
import Navbar from "../components/Navbar";

function ContentManagement() {
  const [content, setContent] = useState({
    title: "",
    description: "",
    contentType: "Other",
    platform: "",
    status: "Draft",
    publishDate: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setContent({
      ...content,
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
        "http://localhost:5000/api/contents",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(content)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save content");
      }

      alert("Content saved successfully!");

      setContent({
        title: "",
        description: "",
        contentType: "Other",
        platform: "",
        status: "Draft",
        publishDate: ""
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
        <h1>Content Management</h1>
        <p>Create and manage marketing content</p>

        <form className="form-container" onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            name="title"
            value={content.title}
            onChange={handleChange}
            placeholder="Enter content title"
            required
          />

          <label>Content</label>
          <textarea
            name="description"
            value={content.description}
            onChange={handleChange}
            placeholder="Enter marketing content"
            rows="5"
            required
          />

          <label>Content Type</label>
          <select
            name="contentType"
            value={content.contentType}
            onChange={handleChange}
          >
            <option value="Blog">Blog</option>
            <option value="Social Media">Social Media</option>
            <option value="Email">Email</option>
            <option value="Video">Video</option>
            <option value="Other">Other</option>
          </select>

          <label>Platform</label>
          <select
            name="platform"
            value={content.platform}
            onChange={handleChange}
            required
          >
            <option value="">Select Platform</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="YouTube">YouTube</option>
            <option value="Website">Website</option>
            <option value="Other">Other</option>
          </select>

          <label>Status</label>
          <select
            name="status"
            value={content.status}
            onChange={handleChange}
          >
            <option value="Draft">Draft</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Published">Published</option>
          </select>

          <label>Publish Date</label>
          <input
            type="date"
            name="publishDate"
            value={content.publishDate}
            onChange={handleChange}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Content"}
          </button>
        </form>
      </div>
    </>
  );
}

export default ContentManagement;
