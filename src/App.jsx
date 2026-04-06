import { useState } from "react";
import { RoleContext } from "./context/RoleContext";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [role, setRole] = useState("admin");

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <Dashboard />
    </RoleContext.Provider>
  );
}
