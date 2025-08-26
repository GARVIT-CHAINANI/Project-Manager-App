import { useState } from "react";
import img from "../assets/no-projects.png";

export default function NoProject({
  isClicked,
  clikHandler,
  onSave,
  setIsClicked,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (title === "") {
      alert("Please fill the title of project!");
      return;
    }
    onSave({ id: Date.now(), title, description, dueDate, tasks: [] });
    setDescription("");
    setDueDate("");
    setTitle("");
  }

  function cancelHandler() {
    setIsClicked(false);
    setTitle("");
    setDescription("");
    setDueDate("");
  }

  const ProjectMaking = (
    <div className="mt-24 text-center w-2/3">
      <form
        className="mt-4 text-right"
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        {/* Top Right Buttons */}
        <menu className="flex items-center justify-end gap-4 my-4">
          <button
            type="button"
            onClick={cancelHandler}
            className="text-stone-800 hover:text-stone-950"
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-6 py-2 rounded-md ${"bg-stone-800 text-stone-50 hover:bg-stone-950"}`}
          >
            Save
          </button>
        </menu>

        {/* Title */}
        <div className="mb-4 text-left">
          <label className="block text-sm font-bold uppercase text-stone-500 mb-1">
            Title
          </label>
          <input
            type="text"
            required
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            className="w-full p-2 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
          />
        </div>

        {/* Description */}
        <div className="mb-4 text-left">
          <label className="block text-sm font-bold uppercase text-stone-500 mb-1">
            Description
          </label>
          <textarea
            rows="2"
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="w-full p-2 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
          ></textarea>
        </div>

        {/* Due Date */}
        <div className="mb-4 text-left">
          <label className="block text-sm font-bold uppercase text-stone-500 mb-1">
            Due Date
          </label>
          <input
            type="date"
            onChange={(e) => setDueDate(e.target.value)}
            value={dueDate}
            className="w-full p-2 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600"
          />
        </div>
      </form>
    </div>
  );

  return isClicked ? (
    ProjectMaking
  ) : (
    <div className="mt-24 text-center w-2/3">
      <img className="w-16 h-16 object-contain mx-auto" src={img} />

      <h2 className="text-xl font-bold text-stone-500 my-4">
        No project selected
      </h2>
      <p className="text-stone-400 mb-4">
        Select a project or get started with new one
      </p>
      <button
        onClick={clikHandler}
        className="px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100"
      >
        Create new project
      </button>
    </div>
  );
}
