import { useState } from "react";

function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  function handleChangeInput(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.password || !formData.email) return;
    const reponse = await fetch("http://localhost:8080/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await reponse.json();
    console.log(data);
  }
  return (
    <div className="thin-scrollbar bg-slate-600 text-white h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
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

export default Home;
