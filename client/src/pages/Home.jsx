import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
function Home() {
  const { token } = useAuth();
  return (
    <div className="thin-scrollbar min-h-[calc(100vh-4rem)] snap-y snap-mandatory scroll-smooth p-4 flex items-center justify-center">
      <div className="text-center max-w-3xl flex flex-col justify-center items-center gap-4">
        <p className="rounded-full p-2 border bg-violet-100 border-violet-400 inline">
          Manage your work. Stay organized.
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl">
          Manage <span className="text-violet-600">Projects.</span>
          <br className="sm:hidden" /> Get Things <span className="text-violet-600">Done.</span>
        </h1>
        <p>ProjectFlow helps you organize projects, manage tasks, and keep track of your work in one simple place.</p>
        <Link to={`${token ? "/dashboard" : "/register"}`}>
          <button className="btn-primary">{token ? "Explore Your Workspace" : "Get Started"}</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
