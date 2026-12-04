import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../../constants.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { FaPencilAlt } from "react-icons/fa";
import ProjectModal from "../../components/ProjectModal.jsx";

function ProjectDetails() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProject();
    fetchTasks();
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

  //   fetching project All tasks
  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks/project/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(res.message || "Failed to fetch tasks:(");
    }
    setTasks(data.tasks);
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-end">
        <div className="flex items-center px-4">
          <p className="font-bold p-4 text-xl capitalize">{project?.name}</p>
          <span
            className="text-violet-700 hover:bg-slate-100 border border-transparent hover:border-slate-300 cursor-pointer p-2 rounded"
            onClick={() => {
              setIsModalOpen(true);
            }}>
            <FaPencilAlt />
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
      </div>

      {project?.description && <p className="text-center">{project.description}</p>}

      <h1 className="font-bold p-4 text-xl">Project Tasks</h1>
      <div className="border border-slate-600 p-2 flex flex-col gap-2">
        {tasks && tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task._id} className="bg-slate-200 ">
              <p>
                {" "}
                <strong>_id:</strong> {task._id}
              </p>
              <p>
                {" "}
                <strong>Title:</strong> {task.title}
              </p>
              <p>
                {" "}
                <strong>Status:</strong> {task.status}
              </p>
              <p>
                {" "}
                <strong>Project:</strong> {task.project}
              </p>
              <p>
                {" "}
                <strong>Created At:</strong> {task.createdAt}
              </p>
              <p>
                {" "}
                <strong>Updates At:</strong> {task.updatedAt}
              </p>
            </div>
          ))
        ) : (
          <p>Tasks not created yed!</p>
        )}
      </div>
    </div>
  );
}

export default ProjectDetails;
