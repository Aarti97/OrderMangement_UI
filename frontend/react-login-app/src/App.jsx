import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import CustomerDashboard from "./pages/CustomerDashboard"; 
import Customer from "./pages/CustomerPage"; // ✅ FIX
import Order from "./pages/OrderPage"; // ✅ FIX
import PrivateRoute from "./routes/PrivateRoute";
import { AuthProvider } from "./auth/AuthContext";
import AddCustomer from "./components/AddCustomerModal";
import AddOrder from "./components/AddOrder";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <CustomerDashboard />
              </PrivateRoute>
            }
          />
          <Route
    path="/customers/add"
    element={
      <PrivateRoute>
        <AddCustomer />
      </PrivateRoute>
    }
    
  />
    <Route
    path="/orders/add"
    element={
      <PrivateRoute>
        <AddOrder />
      </PrivateRoute>
    }
    
  />
    <Route
    path="/orders"
    element={
      <PrivateRoute>
        <Order />
      </PrivateRoute>
    }
    
  />
  <Route
            path="/customers"
            element={
              <PrivateRoute>
                <Customer />
              </PrivateRoute>
            }
          />

        </Routes>
        
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
