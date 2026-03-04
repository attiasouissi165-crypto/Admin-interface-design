import Add from "./components/Add";
import List from "./components/List";
import Orders from "./components/Orders";
import Sidebar from "./components/sidebar";
import Adminlogin from "./components/Adminlogin";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/protectedRoute";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <>
      <Sidebar />
      <Toaster />
      <Routes>
        {/* عند فتح "/" يتم تحويل المستخدم إلى login */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        <Route path="/admin/login" element={<Adminlogin />} />
        <Route
          path="/admin/add"
          element={
            <ProtectedRoute>
              <Add />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/list"
          element={
            <ProtectedRoute>
              <List />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;