import { useRef } from "react";

export default function Task({
  selectedProject,
  projects,
  taskHandler,
  clearTask,
}) {
  const taskInput = useRef();

  const projectIndex = projects.findIndex(
    (project) => project.id === selectedProject.id
  );

  function taskUpdater() {
    if (taskInput.current.value.trim() === "") {
      alert("Task input cannot be empty!");
      return;
    }
    taskHandler(projectIndex, taskInput.current.value);
    taskInput.current.value = "";
  }

  console.log("tasks", selectedProject.tasks);

  return (
    <>
      <div className="flex items-center gap-4">
        <input
          ref={taskInput}
          placeholder="Enter task..."
          className="w-64 px-2 py-1 rounded-sm bg-stone-200"
        />
        <button
          onClick={taskUpdater}
          className="text-stone-800 hover:text-stone-950"
        >
          Add Task
        </button>
      </div>
      {!selectedProject.tasks || selectedProject.tasks.length === 0 ? (
        <p className="text-stone-800 my-4">
          This project does not have any task yet
        </p>
      ) : (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {selectedProject.tasks.map((task, i) => (
            <li key={i} className="flex justify-between my-4">
              {task}
              <button
                onClick={() => clearTask(projectIndex, i)}
                className="text-stone-700 hover:text-red-500"
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
