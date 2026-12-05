import { useEffect, useRef, useState } from "react";
import { API_URL } from "../../constants";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";

function Task() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const titleInputRef = useRef(null);
  const [taskList, setTaskList] = useState([]);
  const [isUpdateTask, setIsUpdateTask] = useState(false);
  const [taskData, setTaskData] = useState({ title: "", status: "todo" });
  const statusEmoji = {
    todo: "📝",
    "in-progress": "⏳",
    done: "✅",
  };

  useEffect(() => {
    fetchTasks();
  }, [token]);

  //   create new task
  const handleCreateTask = async () => {
    try {
      if (taskData.title.trim() === "") return;
      const res = await fetch(`${API_URL}/tasks/`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({ title: taskData.title, projectId }),
      });
      const data = await res.json();
      setTaskList((prev) => [...prev, data.task]);
      setTaskData((prev) => ({ ...prev, title: "" }));
    } catch (error) {
      console.log(error);
    } finally {
      titleInputRef.current.value = "";
    }
  };

  //   task update
  const handleTaskUpdate = async (updatedTask) => {
    try {
      if (!updatedTask.id || !updatedTask.title) return;
      const res = await fetch(`${API_URL}/tasks/${updatedTask.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method: "PUT",
        body: JSON.stringify({
          title: updatedTask.title,
          status: updatedTask.status,
        }),
      });
      const data = await res.json();
      setTaskList((prev) => prev.map((task) => (task._id === data.task._id ? data.task : task)));
      titleInputRef.current.value = "";
    } catch (error) {
      console.log(error);
    } finally {
      setIsUpdateTask(false);
    }
  };

  //   handle task delete
  const handleDeleteTask = async (id) => {
    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "DELETE",
      });
      const data = await res.json();
      setTaskList((prev) => prev.filter((t) => t._id !== data.task._id));
    } catch (error) {
      console.log(error);
    }
  };
  //   fetching project All tasks
  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/tasks/project/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(res.message || "Failed to fetch tasks:(");
      }
      setTaskList(data.tasks);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <div className="flex gap-2 mt-8 max-w-3xl mx-auto">
        <input
          type="text"
          placeholder="Enter title"
          ref={titleInputRef}
          onChange={(e) => setTaskData((prev) => ({ ...prev, title: e.target.value }))}
          className="outline-none border border-violet-300 p-2 text-violet-950 flex-1"
        />
        <button
          className="btn-primary"
          onClick={() => {
            isUpdateTask ? handleTaskUpdate(taskData) : handleCreateTask();
          }}>
          {" "}
          <span className="hidden sm:inline-block">{isUpdateTask ? "Update" : "Create"}</span> Task
        </button>
      </div>

      {/* task list render */}
      <div className="p-2 flex flex-col gap-2 mt-8">
        {taskList && taskList.length > 0 ? (
          taskList.map(({ _id, title, status }) => (
            <div key={_id} className="hover:shadow-md border-2  flex items-center justify-between p-2">
              <div className="flex items-center gap-2">
                <p
                  className="text-xl shadow cursor-pointer"
                  onClick={() => {
                    const updatedStatus =
                      status === "todo" ? "in-progress" : status === "in-progress" ? "done" : "todo";

                    const updatedTask = { title: title, id: _id, status: updatedStatus };
                    setTaskData(updatedTask);
                    handleTaskUpdate(updatedTask);
                  }}>
                  {statusEmoji[status]}
                </p>
                <p className="capitalize">{title}</p>
              </div>
              <div className="flex gap-2 items-center">
                <button
                  className="p-2 hover:bg-violet-300 text-violet-800 hover:text-violet-950 rounded"
                  onClick={() => {
                    titleInputRef.current.focus();
                    setTaskData((prev) => ({ ...prev, id: _id }));
                    titleInputRef.current.value = title;
                    setIsUpdateTask(true);
                  }}>
                  <FaPencilAlt />
                </button>
                <button
                  onClick={() => handleDeleteTask(_id)}
                  className="p-2 hover:bg-red-200 hover:text-red-950 text-red-700">
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center">Tasks not created yed!</p>
        )}
      </div>
    </div>
  );
}

export default Task;
