import { useState } from "react";
import api from "../api/api";
import "../styles/order.css";

const OrderTable = ({ orders = [], refresh, status }) => {
  const [loadingId, setLoadingId] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [paymentModeId, setPaymentModeId] = useState("");
  const [paymentStatusId, setPaymentStatusId] = useState("");

  /* ================= COLUMN VISIBILITY ================= */
  const showAssignedUserColumn = status === "PROCESS" || status === "COMPLETE";
  const showPaymentColumns = status === "COMPLETE";
  const showActionColumn = status !== "COMPLETE";

  /* ================= PENDING → PROCESS ================= */
  const processOrder = async (orderId) => {
    try {
      setLoadingId(orderId);
      await api.patch(`/orders/${orderId}/status`);
      refresh();
    } catch {
      alert("Failed to process order");
    } finally {
      setLoadingId(null);
    }
  };

  /* ================= OPEN COMPLETE MODAL ================= */
  const openCompleteDialog = (order) => {
    setSelectedOrder(order);
    setPaymentModeId("");
    setPaymentStatusId("");
    setShowDialog(true);
  };

  /* ================= PROCESS → COMPLETE ================= */
  const submitComplete = async () => {
    if (!paymentModeId || !paymentStatusId) {
      alert("Select payment mode and payment status");
      return;
    }

    try {
      setLoadingId(selectedOrder.orderId);
      await api.patch(`/orders/${selectedOrder.orderId}/status`, {
        paymentModeId,
        paymentStatusId,
      });
      setShowDialog(false);
      refresh();
    } catch {
      alert("Failed to complete order");
    } finally {
      setLoadingId(null);
    }
  };

  /* ================= ACTION BUTTON ================= */
  const renderAction = (order) => {
    const statusId = order.status?.statusId;

    if (statusId === 1) {
      return (
        <button
          className="btn primary"
          disabled={loadingId === order.orderId}
          onClick={() => processOrder(order.orderId)}
        >
          Process
        </button>
      );
    }

    if (statusId === 2) {
      return (
        <button
          className="btn success"
          disabled={loadingId === order.orderId}
          onClick={() => openCompleteDialog(order)}
        >
          Complete
        </button>
      );
    }

    return "-";
  };

  return (
    <>
      {/* ================= COMPLETE MODAL ================= */}
      {showDialog && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Complete Order</h3>

            <div className="form-group">
              <label>Payment Mode</label>
              <select
                value={paymentModeId}
                onChange={(e) => setPaymentModeId(e.target.value)}
              >
                <option value="">Select</option>
                <option value="1">GPay</option>
                <option value="2">Cash</option>
              </select>
            </div>

            <div className="form-group">
              <label>Payment Status</label>
              <select
                value={paymentStatusId}
                onChange={(e) => setPaymentStatusId(e.target.value)}
              >
                <option value="">Select</option>
                <option value="1">Paid</option>
                <option value="2">Unpaid</option>
              </select>
            </div>

            <div className="modal-actions">
              <button className="btn success" onClick={submitComplete}>
                Submit
              </button>
              <button
                className="btn danger"
                onClick={() => setShowDialog(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TABLE ================= */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Qty</th>
              <th>Status</th>

              <th>Assigned User</th>

              {showPaymentColumns && (
                <>
                  <th>Payment Mode</th>
                  <th>Payment Status</th>
                </>
              )}

              {showActionColumn && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.orderId}>
                  <td>{o.customer?.custId}</td>
                  <td>{o.quantity}</td>
                  <td>{o.status?.statusName}</td>

              
                    <td>{o.assignedUser?.username || "-"}</td>
                

                  {showPaymentColumns && (
                    <>
                      <td>{o.paymentMode?.mode || "-"}</td>
                      <td>{o.paymentStatus?.name || "-"}</td>
                    </>
                  )}

                  {showActionColumn && <td>{renderAction(o)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default OrderTable;
