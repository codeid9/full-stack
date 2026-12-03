import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProjectCard({ data }) {
  const [cardData, setCardData] = useState({});
  useEffect(() => {
    setCardData(data);
  }, [cardData]);

  return (
    <div className="p-4 w-60 rounded border border-slate-400 hover:border-violet-400 transition-all duration-200 max-w-80 hover:shadow-lg flex flex-col">
      <h1 className="text-xl capitalize font-semibold">{cardData.name}</h1>
      <p className="text-slate-700 my-2 flex-1">{cardData.description || "NO description available."}</p>

      <Link to={`/dashboard/projects/${data._id}`} className="text-violet-950 hover:underline font-bold text-sm">
        View Project
      </Link>
    </div>
  );
}

export default ProjectCard;
