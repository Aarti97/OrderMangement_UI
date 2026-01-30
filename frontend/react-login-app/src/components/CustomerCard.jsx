const CustomerCard = ({ customers = [], orders = [] }) => {
  /* ---------- CUSTOMER COUNTS ---------- */
  const activeCustomers = customers.filter(
    c => c.status === "active"
  ).length;

  /* ---------- ORDER COUNTS (BY STATUS ID) ---------- */
  const pendingCount = orders.filter(
    o => o.status?.statusId === 1
  ).length;

  const processCount = orders.filter(
    o => o.status?.statusId === 2
  ).length;

  const completeCount = orders.filter(
    o => o.status?.statusId === 3
  ).length;
 const paidOrders = orders.filter(
    o => o.paymentStatus?.name === "PAID"
  ).length;

  const unpaidOrders = orders.filter(
    o =>
      o.paymentStatus?.name === "UNPAID" ||
      o.paymentStatus?.name === "PENDING"
  ).length;
    /* ---------- PAYMENT MODE ---------- */
  const cashOrders = orders.filter(
    o => o.paymentMode?.id === 1
  ).length;

  const upiOrders = orders.filter(
    o => o.paymentMode?.id === 2
  ).length;

  
  return (
    <div className="summary-cards">
      <div className="summary-card">
        <p>Total Customers</p>
        <h3>{customers.length}</h3>
      </div>

      <div className="summary-card">
        <p>Active Customers</p>
        <h3>{activeCustomers}</h3>
      </div>

      <div className="summary-card">
        <p>Total Orders</p>
        <h3>{orders.length}</h3>
      </div>

      <div className="summary-card pending">
        <p>Pending Orders</p>
        <h3>{pendingCount}</h3>
      </div>

      <div className="summary-card process">
        <p>Processing Orders</p>
        <h3>{processCount}</h3>
      </div>

      <div className="summary-card complete">
        <p>Completed Orders</p>
        <h3>{completeCount}</h3>
      </div>
      <div className="summary-card paid">
        <p>Paid Orders</p>
        <h3>{paidOrders}</h3>
      </div>

      <div className="summary-card unpaid">
        <p>Unpaid Orders</p>
        <h3>{unpaidOrders}</h3>
      </div>
       <div className="summary-card cash">
        <p>Cash Orders</p>
        <h3>{cashOrders}</h3>
      </div>

      <div className="summary-card upi">
        <p>UPI Orders</p>
        <h3>{upiOrders}</h3>
      </div>
    </div>
    
  );
};

export default CustomerCard;
