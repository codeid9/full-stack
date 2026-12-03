import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { API_URL } from "../constants";
import { useAuth } from "../context/AuthContext";

function ProjectModal({ onClose, onProjectCreate }) {
  const { token } = useAuth();
  const [projectData, setProjectData] = useState({ name: "", description: "" });

  const createProject = async (e) => {
    try {
      e.preventDefault();
      // data validation
      if (!projectData?.name.trim() || projectData.name === "") {
        alert("Title is requred!");
        return;
      }
      // post request
      const res = await fetch(`${API_URL}/project/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(projectData),
      });
      const data = await res.json();
      if (res.ok) {
        await onProjectCreate();
      }
      alert(data.message);
    } catch (error) {
      console.log(error);
    } finally {
      onClose();
    }
  };

  return (
    <div className="fixed z-50 inset-0 flex flex-col items-center justify-center gap-4 bg-slate-200 p-2">
      <button onClick={onClose} className="absolute right-2 top-2 p-2 hover:bg-red-200">
        <FaTimes size={20} />
      </button>
      <form onSubmit={createProject} className="p-4 flex flex-col gap-2 w-full sm:w-[480px]">
        <input
          type="text"
          className="form-input"
          placeholder="Enter project name"
          onChange={(e) => setProjectData((prev) => ({ ...prev, name: e.target.value }))}
          value={projectData.name}
        />
        <input
          type="text"
          className="form-input"
          placeholder="Enter project description"
          onChange={(e) => setProjectData((prev) => ({ ...prev, description: e.target.value }))}
          value={projectData.description}
        />
        <button className="btn-primary mt-2" type="submit">
          Create Project
        </button>
      </form>
    </div>
  );
}

export default ProjectModal;
