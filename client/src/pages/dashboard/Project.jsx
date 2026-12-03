import { useEffect, useState } from "react";
import ProjectModal from "../../components/ProjectModal";
import { API_URL } from "../../constants";
import { useAuth } from "../../context/AuthContext";
import ProjectCard from "../../components/ProjectCard";

function Project() {
  const { token } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectList, setProjectList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyProjects();
  }, [token]);

  // fetch all projects
  const fetchMyProjects = async () => {
    try {
      const res = await fetch(`${API_URL}/project/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setProjectList(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };
  if (loading)
    return (
      <div className="flex items-center justify-center min-h-full">
        <p className="text-violet-600 font-bold text-3xl">Loading...</p>
      </div>
    );
  return (
    <div>
      <div className="flex items-center px-2 py-4 justify-between">
        <h1 className="text-xl font-bold">My Project </h1>
        <p>Projects:{projectList.length}</p>
      </div>
      <div className="flex justify-between items-center p-2">
        <p>Manage all projects in one place</p>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          Create Project
        </button>
        {/* project modal */}
        {isModalOpen && <ProjectModal onProjectCreate={fetchMyProjects} onClose={() => setIsModalOpen(false)} />}
      </div>
      <div className="w-full border border-slate-300 p-2 rounded">search filter box</div>
      <div>
        {/* project cards render */}
        <div className="flex gap-2 flex-wrap w-full border border-slate-300 h-full mt-2 p-4">
          {projectList && projectList.length > 0 ? (
            projectList.map((data, index) => <ProjectCard key={index} data={data} />)
          ) : (
            <p className="text-center w-full">Projects not created yet!</p>
          )}
        </div>
        {/* make pagination if need */}
      </div>
    </div>
  );
}

export default Project;
