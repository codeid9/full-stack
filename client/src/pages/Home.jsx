import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="thin-scrollbar bg-slate-600 text-white h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth p-4">
      <button className="btn-gray" onClick={() => navigate("/login")}>
        Login
      </button>
      <button className="btn-gray ml-4" onClick={() => navigate("register")}>
        Register
      </button>
    </div>
  );
}

export default Home;
