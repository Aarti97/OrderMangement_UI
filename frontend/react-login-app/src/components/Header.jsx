import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({ title }) => {
  const navigate = useNavigate();

  return (
    <div className="header">
      <h2>{title}</h2>


    </div>
  );
};

export default Header;
