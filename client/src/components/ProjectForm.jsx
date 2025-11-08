import { Brain, Plus, Trash2, GraduationCap, Folder } from 'lucide-react';
import React from 'react';

const ProjectForm = ({ data, onChange }) => {

  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      tech_stack: "", // keep the pipe separator you wanted
      description: "• ",
    };
    onChange([...data, newProject]);
  };

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleDescriptionInput = (e, index) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newValue = e.target.value + '\n• ';
      updateProject(index, 'description', newValue);
    } else {
      updateProject(index, 'description', e.target.value);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            Projects
          </h3>
          <p className="text-sm text-gray-500">Add your project details</p>
        </div>

        <button
          onClick={addProject}
          type="button"
          className="flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors"
        >
          <Plus className="size-4" />
          Add Project
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Folder className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No projects added yet.</p>
          <p className="text-sm">Click "Add Project" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4 mt-6">
          {data.map((project, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3"
            >
              <div className="flex justify-between items-start">
                <h4>Project #{index + 1}</h4>
                <button
                  onClick={() => removeProject(index)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <input
                  value={project.name || ""}
                  onChange={(e) => updateProject(index, "name", e.target.value)}
                  type="text"
                  placeholder="Project Title"
                  className="px-3 py-2 text-sm border rounded-lg"
                />

                <input
                  value={project.type || ""}
                  onChange={(e) => updateProject(index, "type", e.target.value)}
                  type="text"
                  placeholder="Type (e.g., Full-stack, ML, Web)"
                  className="px-3 py-2 text-sm border rounded-lg"
                />

                <input
                  value={project.tech_stack || ""}
                  onChange={(e) =>
                    updateProject(index, "tech_stack", e.target.value)
                  }
                  type="text"
                  placeholder="Tech Stack (e.g., React | Node.js | MongoDB)"
                  className="w-full px-3 py-2 text-sm border rounded-lg"
                />

                <div className="space-y-2 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Project Description
                    </label>
                    <button
                      type="button"
                      className="flex items-center gap-1 px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50"
                    >
                      <Brain className="w-3 h-3" />
                      Enhance with AI
                    </button>
                  </div>
                  <textarea
                    value={project.description || ""}
                    onChange={(e) =>
                      updateProject(index, "description", e.target.value)
                    }
                    onKeyDown={(e) => handleDescriptionInput(e, index)}
                    rows={4}
                    className="w-full text-sm px-3 py-2 rounded-lg border resize-none"
                    placeholder="• Describe your project..."
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectForm;
