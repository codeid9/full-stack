import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../constants.js";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  function handleChangeInput(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      if (!formData.password || !formData.email) return;
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        login(data.user, data.token);

        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div>
      <section className="bg-gray-700 text-center">
        <h1>Login User</h1>
        <form className="flex flex-col w-96 gap-2 m-auto py-4 text-black" onSubmit={(e) => handleSubmit(e)}>
          <input
            type="email"
            placeholder="Enter Email"
            className="p-2"
            value={formData.email}
            onChange={handleChangeInput}
            name="email"
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="p-2"
            value={formData.password}
            onChange={handleChangeInput}
            name="password"
            required
          />
          <input type="submit" value="Login" className="bg-blue-900 py-2 text-white cursor-pointer" />
        </form>
      </section>
    </div>
  );
}

export default Login;
