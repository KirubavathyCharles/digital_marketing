
import { useState } from "react";
import Navbar from "../components/Navbar";

function ContentManagement() {
  const [content, setContent] = useState({
    title: "",
    description: "",
    image: "",
    platform: "",
    publishDate: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(content);
    alert("Content Added Successfully!");

    setContent({
      title: "",
      description: "",
      image: "",
      platform: "",
      publishDate: ""
    });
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
            value={content.title}
            onChange={(e) =>
              setContent({ ...content, title: e.target.value })
            }
            placeholder="Enter content title"
            required
          />

          <label>Content</label>
          <textarea
            value={content.description}
            onChange={(e) =>
              setContent({ ...content, description: e.target.value })
            }
            placeholder="Enter marketing content"
            rows="5"
            required
          />

          <label>Image URL</label>
          <input
            value={content.image}
            onChange={(e) =>
              setContent({ ...content, image: e.target.value })
            }
            placeholder="Enter image URL"
          />

          <label>Platform</label>
          <select
            value={content.platform}
            onChange={(e) =>
              setContent({ ...content, platform: e.target.value })
            }
            required
          >
            <option value="">Select Platform</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="YouTube">YouTube</option>
          </select>

          <label>Publish Date</label>
          <input
            type="date"
            value={content.publishDate}
            onChange={(e) =>
              setContent({ ...content, publishDate: e.target.value })
            }
          />

          <button type="submit">Save Content</button>
        </form>
      </div>
    </>
  );
}

export default ContentManagement;

