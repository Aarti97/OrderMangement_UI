import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/addCustomer.css";

const AddOrder = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [customers, setCustomers] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [customerId, setCustomerId] = useState("");
  const [message, setMessage] = useState("");

  /* ================= FETCH CUSTOMERS ================= */
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/customers", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setCustomers(res.data))
      .catch(err => console.error("Customers error", err));
  }, [token]);

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      customerId: customerId,
      quantity: Number(quantity)
    };

    try {
      await axios.post("http://localhost:8080/api/orders", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      setMessage("✅ Order added successfully");
      setTimeout(() => navigate("/orders"), 1200);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add order");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <div className="page-header">
          <h2>Add Order</h2>
          <button className="secondary-btn" onClick={() => navigate("/orders")}>
            ← Back
          </button>
        </div>

        <div className="form-card">
          {message && <p className="success-msg">{message}</p>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              {/* CUSTOMER */}
              <div>
                <label>Customer</label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.custId}>
                      {c.custId}
                    </option>
                  ))}
                </select>
              </div>

              {/* QUANTITY */}
              <div>
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                />
              </div>

            </div>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => navigate("/orders")}
              >
                Cancel
              </button>

              <button type="submit" className="primary-btn">
                Save Order
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddOrder;
