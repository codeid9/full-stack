import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="">
      <h1 className=" p-4 text-right capitalize font-extrabold ">{user.name}</h1>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <div className="w-full md:w-52 lg:w-72 h-36 border rounded border-violet-400"></div>
        <div className="w-full md:w-52 lg:w-72 h-36 border rounded border-violet-400"></div>
        <div className="w-full md:w-52 lg:w-72 h-36 border rounded border-violet-400"></div>
      </div>
    </div>
  );
}

export default Dashboard;
