import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../constants.js";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
function Register() {
  const { token } = useAuth();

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
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
      alert(data.message);
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  }

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
      <section className="text-center p-4 w-full sm:w-[480px]">
        <h1 className="text-3xl font-bold">Register User</h1>
        <form className="flex flex-col gap-3 m-auto py-4 text-black" onSubmit={(e) => handleSubmit(e)}>
          <input
            type="text"
            placeholder="Enter Name"
            className="form-input"
            value={formData.name}
            onChange={handleChangeInput}
            name="name"
            required
          />
          <input
            type="email"
            placeholder="Enter Email"
            className="form-input"
            value={formData.email}
            onChange={handleChangeInput}
            name="email"
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="form-input"
            value={formData.password}
            onChange={handleChangeInput}
            name="password"
            required
          />
          <input type="submit" value="Register User" className="btn-primary" />
          <Link className="text-violet-800 underline mt-4" to="/login">
            Already have account?
          </Link>
        </form>
      </section>
    </div>
  );
}

export default Register;
