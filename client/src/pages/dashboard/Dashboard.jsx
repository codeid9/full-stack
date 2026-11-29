import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="">
      <h1 className="font-bold">Hi,{user.name}</h1>
      <p>
        <strong>Email:</strong>
        {user.email}
      </p>
    </div>
  );
}

export default Dashboard;
