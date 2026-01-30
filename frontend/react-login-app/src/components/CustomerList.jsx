import CustomerCard from "./CustomerCard";

const CustomerList = ({ customers }) => {
  return (
    <div className="card-container">
      {customers.map((item) => (
        <CustomerCard key={item.id} data={item} />
      ))}
    </div>
  );
};

export default CustomerList;
