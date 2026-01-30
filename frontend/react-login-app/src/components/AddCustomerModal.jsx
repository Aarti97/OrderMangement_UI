import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/addCustomer.css";

const AddCustomer = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    society: "",
    building: "",
    roomNo: "",
    phoneNo: "",
    status: "active"
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:8080/api/customers",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(res.data.message);

      // Optional redirect
      setTimeout(() => navigate("/dashboard"), 1500);

    } catch (error) {
      console.error(error);
      setMessage("Failed to add customer");
    }
  };

  return (
    <div className="layout">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="content">
        {/* Page Header */}
        <div className="page-header">
          <h2>Add Customer</h2>
          <button
            className="secondary-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back
          </button>
        </div>

        {/* Form Card */}
        <div className="form-card">
          {message && <p className="success-msg">{message}</p>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div>
                <label>Society Name</label>
                <input
                  type="text"
                  name="society"
                  placeholder="Enter society name"
                  value={formData.society}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Building</label>
                <input
                  type="text"
                  name="building"
                  placeholder="Enter building name"
                  value={formData.building}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Room No</label>
                <input
                  type="text"
                  name="roomNo"
                  placeholder="Enter room number"
                  value={formData.roomNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phoneNo"
                  placeholder="Enter phone number"
                  value={formData.phoneNo}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

            </div>

            {/* Actions */}
            <div className="form-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>

              <button type="submit" className="primary-btn">
                Save Customer
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddCustomer;
