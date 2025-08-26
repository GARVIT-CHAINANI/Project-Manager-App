import React from "react";
import { useEffect, useState } from "react";

import Project from "./Components/Project";
import SideBar from "./Components/SideBar";

function App() {
  const [isClicked, setIsClicked] = useState(false);
  const [projects, setProjects] = useState(() => {
    const storedProjects = localStorage.getItem("projects");
    return storedProjects ? JSON.parse(storedProjects) : [];
  });
  const [isProjectSelected, setIsProjectSelected] = useState(false);
  const [selectedProject, setSelectedProject] = useState({});

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  function clikHandler() {
    setIsClicked(true);
    setIsProjectSelected(false);
    setSelectedProject({});
  }

  function saveHandler(newData) {
    setProjects([newData, ...projects]);
    setIsClicked(false);
  }

  function slectProject(id) {
    const project = projects.find((p) => p.id === id);
    if (project) {
      setSelectedProject(project);
      setIsProjectSelected(true);
      setIsClicked(false);
    }
  }
  console.log("selected project", selectedProject);

  function taskHandler(projectIndex, newTask = []) {
    setProjects((prevProjects) => {
      const copyProjects = [...prevProjects];
      const currentProjectCopy = { ...copyProjects[projectIndex] };

      currentProjectCopy.tasks = [...currentProjectCopy.tasks, newTask];

      copyProjects[projectIndex] = currentProjectCopy;

      // update selectedProject if this is the selected project
      if (selectedProject.id === prevProjects[projectIndex].id) {
        setSelectedProject(currentProjectCopy);
      }

      return copyProjects;
    });
  }

  function deleteProject() {
    setProjects((prevProjects) => {
      const copyProjects = [...prevProjects];
      const index = copyProjects.findIndex(
        (project) => project.id === selectedProject.id
      );
      if (index !== -1) {
        copyProjects.splice(index, 1); // delete just 1 project
      }
      return copyProjects;
    });

    setSelectedProject({});
    setIsProjectSelected(false);
  }
  function clearTask(projectIndex, taskIndex) {
    setProjects((prevProjects) => {
      const copyProjects = [...prevProjects];
      const currentProjectCopy = { ...copyProjects[projectIndex] };

      currentProjectCopy.tasks = currentProjectCopy.tasks.filter(
        (_, i) => i !== taskIndex
      );

      copyProjects[projectIndex] = currentProjectCopy;

      if (selectedProject.id === prevProjects[projectIndex].id) {
        setSelectedProject(currentProjectCopy);
      }

      return copyProjects;
    });
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
      <SideBar
        clikHandler={clikHandler}
        projects={projects}
        selectedProject={selectedProject}
        slectProject={slectProject}
      />
      <Project
        isClicked={isClicked}
        clikHandler={clikHandler}
        projects={projects}
        saveHandler={saveHandler}
        setIsClicked={setIsClicked}
        selectedProject={selectedProject}
        isProjectSelected={isProjectSelected}
        taskHandler={taskHandler}
        deleteProject={deleteProject}
        clearTask={clearTask}
        // tasks={tasks}
        // taskHandler={taskHandler}
      />
    </main>
  );
}

export default App;
