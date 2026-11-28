import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function Dashboard() {
  const [user, setUser] = useState({ name: "", email: "" });
  useEffect(() => {
    const { name, email } = JSON.parse(localStorage.getItem("user"));
    setUser({ name, email });
  }, []);
  return (
    <div className="p-4">
      <h1 className="font-bold">Hi,{user.name}</h1>
      <p>
        <strong>Email:</strong>
        {user.email}
      </p>
    </div>
  );
}

export default Dashboard;
