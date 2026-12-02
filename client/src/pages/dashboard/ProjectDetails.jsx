import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../../constants.js";
import { useAuth } from "../../context/AuthContext.jsx";

function ProjectDetails() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);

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
    <div>
      <div className="flex items-center">
        <Link to="/dashboard/projects" className="bg-black text-white py-2 px-4">
          Go Back
        </Link>
        <h1 className="font-bold p-4 text-xl">Project Details page</h1>
      </div>
      <div className="border border-slate-600 p-2">
        <p>
          {" "}
          <strong>_id:</strong> {project?._id}
        </p>
        <p>
          {" "}
          <strong>Name:</strong> {project?.name}
        </p>
        <p>
          {" "}
          <strong>Description:</strong> {project?.description}
        </p>
        <p>
          {" "}
          <strong>Owner:</strong> {project?.owner}
        </p>
        <p>
          {" "}
          <strong>CreatedAt:</strong> {project?.createdAt}
        </p>
      </div>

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
