const TemplateForm = ({
  name,
  template,
  error,
  onNameChange,
  onTemplateChange,
}) => (
  <div className="mt-4 space-y-4">
    <div>
      <label className="block mb-1 font-medium text-text-primary">
        Template Name
      </label>
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        className={`theme-input w-full ${error ? "border-red-500" : ""}`}
        placeholder="Enter template name"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>

    <div>
      <label className="block mb-1 font-medium text-text-primary">
        Write HTML Template
      </label>
      <textarea
        value={template}
        onChange={(e) => onTemplateChange(e.target.value)}
        rows={10}
        className="theme-textarea w-full"
        placeholder="Enter your HTML template with placeholders like {{company.name}}. Supports inline style!"
      />
    </div>
  </div>
);

export default TemplateForm;
