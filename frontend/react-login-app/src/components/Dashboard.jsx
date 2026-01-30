import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SummaryCards from "../components/CustomerCard";
import CustomerTable from "../components/CustomerTable";


const data = [
  { id: 1, name: "Amit Shah", phone: "9076167977", building: "L32", orders: 5, status: "active" },
  { id: 2, name: "Rahul Patil", phone: "9076167977", building: "L20", orders: 2, status: "active" },
  { id: 3, name: "Sneha Kulkarni", phone: "9076167977", building: "L31", orders: 1, status: "inactive" }
];

const CustomerDashboard = () => (
  <div className="layout">
    <Sidebar />

    <main className="content">
      <Header />
      <SummaryCards />

      <div className="search-tabs">
        <input placeholder="Search customer..." />
        <div className="tabs">
          <span className="active">All</span>
          <span>Active</span>
          <span>Inactive</span>
        </div>
      </div>

      <CustomerTable data={data} />
    </main>
  </div>
);

export default CustomerDashboard;
