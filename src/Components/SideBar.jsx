export default function SideBar({
  clikHandler,
  projects,
  selectedProject,
  slectProject,
}) {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">
        YOUR PROJECTS
      </h2>

      <button
        onClick={clikHandler}
        className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100"
      >
        + Add Project
      </button>

      <ul className="mt-8">
        {projects.map((project) => {
          return (
            <li onClick={() => slectProject(project.id)} key={project.id}>
              <button
                className={`w-full text-left px-3 py-2 rounded-md my-1 transition-colors duration-200
  ${
    selectedProject.id === project.id
      ? "bg-stone-600 text-stone-50"
      : "hover:bg-stone-700 hover:text-stone-200"
  }`}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
