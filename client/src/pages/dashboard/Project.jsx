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
      <div className="h-16 flex justify-end items-center px-4 border-b">
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          Create Project
        </button>
        {/* project modal */}
        {isModalOpen && (
          <ProjectModal
            onProjectCreate={(project) => setProjectList((prev) => [...prev, project])}
            onClose={() => setIsModalOpen(false)}
            isEdit={false}
          />
        )}
      </div>
      <div className="p-4">
        <div className="w-full border border-slate-300 p-2 rounded mt-4">search filter box</div>
        <div className="p-4">
          {/* project cards render */}
          <div className="w-fit mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectList && projectList.length > 0 ? (
              projectList.map((data) => (
                <ProjectCard
                  key={data._id}
                  data={data}
                  onDelete={(id) => {
                    setProjectList((prev) => prev.filter((p) => p._id !== id));
                  }}
                />
              ))
            ) : (
              <p className="text-center w-full">Projects not created yet!</p>
            )}
          </div>
          {/* make pagination if need */}
        </div>
      </div>
    </div>
  );
}

export default Project;
