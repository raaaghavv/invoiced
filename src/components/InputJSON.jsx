import { AlertCircle } from "lucide-react";

function InputJSON({ jsonInput, setJsonInput, jsonError }) {
  return (
    <div className="theme-card p-4 space-y-2">
      <label className="font-medium block text-text-primary">
        Invoice JSON
      </label>

      {jsonError && (
        <div className="text-red-500 text-sm mb-2 flex items-center gap-2">
          <AlertCircle size={16} />
          {jsonError}
        </div>
      )}

      <textarea
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        rows={20}
        className={`theme-textarea w-full resize-y ${
          jsonError ? "border-red-500" : "border-medium"
        }`}
        placeholder="Paste your JSON here"
      />
    </div>
  );
}

export default InputJSON;
