import { useState } from "react";
import Login from "../Pages/Login/Login";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Login setUser={setUser} />
  );
}
