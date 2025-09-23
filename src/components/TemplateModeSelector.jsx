const TemplateModeSelector = ({ onSelectMode }) => (
  <div className="space-x-4">
    <button
      className="theme-button-primary"
      onClick={() => onSelectMode("html")}
    >
      HTML Template
    </button>

    <div className="relative inline-block">
      <button className="bg-blue-400 text-white px-4 py-1.5 rounded cursor-not-allowed relative group">
        DOCX Upload
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          In Development
        </div>
      </button>
    </div>
  </div>
);

export default TemplateModeSelector;
