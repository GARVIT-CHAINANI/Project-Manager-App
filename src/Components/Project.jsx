import NoProject from "./NoProject";
import Task from "./Tasks";

export default function Project({
  isClicked,
  clikHandler,
  projects,
  saveHandler,
  setIsClicked,
  selectedProject,
  isProjectSelected,
  taskHandler,
  deleteProject,
  clearTask,
}) {
  console.log("projects", projects);

  console.log("is project slected", isProjectSelected);

  return isProjectSelected ? (
    <div className="w-[35rem] mt-16">
      <header className="pb-4 mb-4 border-b-2 border-stone-300">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-stone-600 mb-2">
            {selectedProject.title}
          </h1>
          <button
            onClick={deleteProject}
            className="text-stone-600 hover:text-stone-950"
          >
            Delete
          </button>
        </div>
        <p className="mb-4 text-stone-400">
          {selectedProject.dueDate
            ? new Date(selectedProject.dueDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : ""}
        </p>
        <p className="text-stone-600 whitespace-pre-wrap">
          {selectedProject.description}
        </p>
      </header>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
      <Task
        taskHandler={taskHandler}
        projects={projects}
        selectedProject={selectedProject}
        clearTask={clearTask}
      />
    </div>
  ) : (
    <NoProject
      isClicked={isClicked}
      clikHandler={clikHandler}
      onSave={saveHandler}
      setIsClicked={setIsClicked}
    />
  );
}
