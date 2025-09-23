import { useRef, useEffect } from "react";
import { useModalState, TEMPLATE_MODES } from "../hooks/useModalState";
import TemplateModeSelector from "./TemplateModeSelector";
import TemplateForm from "./TemplateForm";
import ModalActions from "./ModalActions";

function CreateTemplateModal({ templates, setTemplates, setSelectedTemplate, onClose }) {
  const { state, setMode, setName, setTemplate, setError, reset } = useModalState();
  const modalRef = useRef(null);

  const validateTemplate = (name) => {
    if (!name.trim()) return "Template name is required";
    if (templates.find(t => t.name.toLowerCase() === name.trim().toLowerCase()))
      return "A template with this name already exists";
    return "";
  };

  const handleNameChange = (newName) => {
    setName(newName);
    setError(validateTemplate(newName));
  };

  const handleSaveTemplate = () => {
    const error = validateTemplate(state.name);
    if (error) return setError(error);
    if (!state.template.trim()) return setError("Template content is required");

    const newTemplate = { name: state.name.trim(), code: state.template };
    setTemplates(prev => [...prev, newTemplate]);
    setSelectedTemplate(state.name.trim());
    handleClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) handleClose();
  };

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  const canSave = state.name.trim() && state.template.trim() && !state.error;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/15" onClick={handleOverlayClick}>
      <div ref={modalRef} className="theme-card w-full max-w-md p-6 rounded">
        <h3 className="text-lg font-bold mb-4 text-text-primary">Create New Template</h3>

        {state.mode === TEMPLATE_MODES.SELECTION && <TemplateModeSelector onSelectMode={setMode} />}
        {state.mode === TEMPLATE_MODES.HTML && (
          <TemplateForm
            name={state.name}
            template={state.template}
            error={state.error}
            onNameChange={handleNameChange}
            onTemplateChange={setTemplate}
          />
        )}

        <ModalActions
          mode={state.mode}
          onClose={handleClose}
          onSave={handleSaveTemplate}
          canSave={canSave}
        />
      </div>
    </div>
  );
}

export default CreateTemplateModal;
