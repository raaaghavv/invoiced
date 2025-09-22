function CreateTemplateModal({
  setTemplateMode,
  setNewTemplateName,
  setHtmlTemplate,
  setShowModal,
  templateMode,
  newTemplateName,
  htmlTemplate,
  setTemplates,
  templates,
  setSelectedTemplate,
}) {
  const handleSaveTemplate = () => {
    if (newTemplateName.trim()) {
      setTemplates([
        ...templates,
        { name: newTemplateName, code: htmlTemplate },
      ]);
      setSelectedTemplate(newTemplateName);
    }
    setShowModal(false);
    setTemplateMode("");
    setHtmlTemplate("");
    setNewTemplateName("");
  };
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-4">Create New Template</h3>
        {!templateMode && (
          <div className="space-x-4">
            <button
              className="bg-indigo-500 text-white px-4 py-2 rounded"
              onClick={() => setTemplateMode("html")}
            >
              HTML Template
            </button>
            <button
              className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={() => alert("DOCX upload clicked")}
            >
              DOCX Upload
            </button>
          </div>
        )}
        {templateMode === "html" && (
          <div className="mt-4 space-y-4">
            <div>
              <label className="block mb-1 font-medium">Template Name</label>
              <input
                type="text"
                value={newTemplateName}
                onChange={(e) => setNewTemplateName(e.target.value)}
                className="w-full border rounded p-2"
                placeholder="Enter template name"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">
                Write HTML Template
              </label>
              <textarea
                value={htmlTemplate}
                onChange={(e) => setHtmlTemplate(e.target.value)}
                rows={10}
                className="w-full border rounded p-2 font-mono text-sm"
              />
            </div>
          </div>
        )}
        <div className="mt-4 flex justify-end space-x-2">
          <button
            className="px-4 py-2 border rounded"
            onClick={() => {
              setShowModal(false);
              setTemplateMode("");
              setHtmlTemplate("");
              setNewTemplateName("");
            }}
          >
            Close
          </button>
          {templateMode === "html" && (
            <button
              className="px-4 py-2 bg-indigo-500 text-white rounded"
              onClick={handleSaveTemplate}
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateTemplateModal;
