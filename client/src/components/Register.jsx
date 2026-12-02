import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../constants.js";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  function handleChangeInput(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(e) {
    try {
      e.preventDefault();
      if (!formData.name || !formData.password || !formData.email) return;
      const reponse = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await reponse.json();
      if (!data.token || !data.user) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (error) {
      console.log(error.message);
    }
  }
  return (
    <div>
      <section className="bg-gray-700 text-center">
        <h1>Register User</h1>
        <form className="flex flex-col w-96 gap-2 m-auto py-4 text-black" onSubmit={(e) => handleSubmit(e)}>
          <input
            type="text"
            placeholder="Enter Name"
            className="p-2"
            value={formData.name}
            onChange={handleChangeInput}
            name="name"
            required
          />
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
          <input type="submit" value="Register User" className="bg-blue-900 py-2 text-white cursor-pointer" />
        </form>
      </section>
    </div>
  );
}

export default Register;
