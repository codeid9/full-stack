import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { API_URL } from "../constants.js";
import { Link } from "react-router-dom";

function Login() {
  const { login, token } = useAuth();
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
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      login(data.user, data.token);
      navigate("/dashboard");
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
      <section className="text-center p-4  w-full sm:w-[480px]">
        <h1 className="text-3xl font-bold">Login User</h1>
        <form className="flex flex-col gap-2 m-auto py-4 text-black" onSubmit={(e) => handleSubmit(e)}>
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
          <input type="submit" value="Login" className="btn-primary" />
          <Link className="text-violet-800 underline mt-4" to="/register">
            Don't have an account?
          </Link>
        </form>
      </section>
    </div>
  );
}

export default Login;
