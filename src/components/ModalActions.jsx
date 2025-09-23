const ModalActions = ({ mode, onClose, onSave, canSave }) => (
  <div className="mt-4 flex justify-end space-x-2">
    <button className="theme-button-secondary" onClick={onClose}>
      Close
    </button>
    {mode === "html" && (
      <button
        className={`theme-button-primary ${
          !canSave ? "opacity-50 cursor-not-allowed" : ""
        }`}
        onClick={onSave}
        disabled={!canSave}
      >
        Save
      </button>
    )}
  </div>
);

export default ModalActions;
