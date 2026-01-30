import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";

import api from "../api/api";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SummaryCards from "../components/CustomerCard";
import SearchTabs from "../components/SearchTabs";
import CustomerTable from "../components/CustomerTable";

import "../styles/card.css";

const Customer = () => {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  useEffect(() => {
    api.get("/customers").then(res => setCustomers(res.data));
    api.get("/orders").then(res => setOrders(res.data));
  }, []);

  const filteredCustomers = customers.filter(c => {
    const matchesSearch =
      `${c.custId} ${c.phoneNo} ${c.building}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === "all" || c.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="layout">
      <Sidebar
        customersCount={customers.length}
        ordersCount={orders.length}
      />

      <main className="content">
        {/* Header with Action Button */}
        <div className="page-header">
          <Header title="Customer Management" />

          <button
            className="primary-btn"
            onClick={() => navigate("/customers/add")}
          >
            <Plus size={18} /> Add Customer
          </button>
        </div>

        {/* Summary Cards */}
      

        {/* Search & Filter */}
        <SearchTabs
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        {/* Customer Table */}
        <CustomerTable data={filteredCustomers} />
      </main>
    </div>
  );
};

export default Customer;
