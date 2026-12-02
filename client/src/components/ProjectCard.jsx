import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProjectCard({ data }) {
  const [cardData, setCardData] = useState({});
  useEffect(() => {
    setCardData(data);
    console.log(cardData);
  }, [cardData]);

  return (
    <div className="p-2 border max-w-80">
      <h1 className="text-xl font-semibold">{cardData.name}</h1>
      <p className="text-slate-700">{cardData.description || "NO description available."}</p>
      <Link to={`/dashboard/projects/${data._id}`}>
        <button className="btn-primary">View Project</button>
      </Link>
    </div>
  );
}

export default ProjectCard;
