import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../../constants.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { FaPencilAlt } from "react-icons/fa";
import ProjectModal from "../../components/ProjectModal.jsx";
import Task from "./Task.jsx";

function ProjectDetails() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProject();
  }, [projectId, token]);

  //   fetching project details
  async function fetchProject() {
    try {
      const res = await fetch(`${API_URL}/project/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch");
      }
      setProject(data);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="px-4 py-6 container mx-auto">
      <div className="flex items-center px-4 justify-center">
        <p className="font-bold p-4 text-2xl capitalize">{project?.name}</p>
        <span
          className="text-violet-700 hover:bg-slate-100 border border-transparent hover:border-slate-300 cursor-pointer rounded"
          onClick={() => {
            setIsModalOpen(true);
          }}>
          <FaPencilAlt size={20} />
        </span>
        {isModalOpen && (
          <ProjectModal
            onProjectUpdate={(project) => setProject(project)}
            onClose={() => setIsModalOpen(false)}
            isEdit={true}
            project={project}
          />
        )}
      </div>

      {project?.description && <p className="text-center capitalize text-slate-700">{project.description}</p>}

      <Task />
    </div>
  );
}

export default ProjectDetails;
