import { ChevronDown, Plus } from "lucide-react";
import { useState, useRef, useEffect } from "react";

function SelectInvoiceTemplate({
  selectedTemplate,
  setSelectedTemplate,
  templates,
  setShowModal,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="block font-medium text-text-primary">
          Invoice Template
        </label>

        <button
          className="border border-light rounded-md px-2 py-1 bg-card flex items-center gap-1"
          onClick={() => setShowModal(true)}
        >
          <Plus size={16} />
          Template
        </button>
      </div>

      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          className="theme-select w-full flex justify-between items-center pr-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {selectedTemplate || "Select template"}
          <ChevronDown size={16} className="text-text-muted" />
        </button>

        {isOpen && (
          <ul className="absolute z-20 mt-1 w-full bg-card border border-light rounded shadow-lg max-h-60 overflow-y-auto">
            {templates.map((tpl, idx) => {
              const isSelected = tpl.name === selectedTemplate;
              return (
                <li
                  key={idx}
                  className={`px-3 py-2 cursor-pointer transition-colors duration-150
                    ${
                      isSelected
                        ? "bg-primary-light text-primary font-medium"
                        : ""
                    }
                  `}
                  onClick={() => {
                    setSelectedTemplate(tpl.name);
                    setIsOpen(false);
                  }}
                >
                  {tpl.name}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SelectInvoiceTemplate;
