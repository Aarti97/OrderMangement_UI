import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import api from "../api/api";
import Sidebar from "../components/Sidebar";
import SearchTabs from "../components/SearchTabsOrder";
import OrderTable from "../components/OrderTable";

import "../styles/card.css";

const OrderPage = () => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [loading, setLoading] = useState(false);

  /* ================= FETCH ORDERS BY STATUS ================= */
  useEffect(() => {
    fetchOrdersByStatus();
  }, [status]);

  const fetchOrdersByStatus = async () => {
    try {
      setLoading(true);

      let url = "/orders";

      if (status === "PENDING") url = "/orders/status/1";
      if (status === "PROCESS") url = "/orders/status/2";
      if (status === "COMPLETE") url = "/orders/status/3";

      const res = await api.get(url);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SEARCH FILTER ONLY ================= */
  const filteredOrders = orders.filter((o) =>
    o.customer?.custId
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        {/* HEADER */}
        <div className="page-header order-header">
          <div>
            <h2>Orders</h2>
            <p className="sub-text">Manage customer orders</p>
          </div>

          <button
            className="primary-btn"
            onClick={() => navigate("/orders/add")}
          >
            <Plus size={18} /> Add Order
          </button>
        </div>

        {/* SEARCH + TABS */}
        <SearchTabs
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        {/* TABLE */}
        {loading ? (
          <p>Loading orders...</p>
        ) : (
          <OrderTable
            orders={filteredOrders}
            refresh={fetchOrdersByStatus}
            status={status}
          />
        )}
      </main>
    </div>
  );
};

export default OrderPage;
