import { MoreVertical } from "lucide-react";

const CustomerTable = ({ data }) => (
  <div className="table-wrapper">
    <table>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Phone</th>
          <th>Building</th>
          <th>Room</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {data.map(c => (
          <tr key={c.id}>
            <td>{c.custId}</td>
            <td>{c.phoneNo}</td>
            <td>{c.building}</td>
            <td>{c.roomNo}</td>
            <td>
              <span className={`status ${c.status}`}>
                {c.status}
              </span>
            </td>
          
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default CustomerTable;
