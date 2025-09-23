import { useEffect, useState, useRef } from "react";
import DOMPurify from "dompurify";
import Handlebars from "handlebars";
import html2pdf from "html2pdf.js";
import { registerHelpers } from "./handlebars/helpers";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import InputJSON from "./components/InputJSON";
import PreviewPDF from "./components/PreviewPDF";
import SelectInvoiceTemplate from "./components/SelectInvoiceTemplate";
import CreateTemplateModal from "./components/CreateTemplateModal";
import {
  getStoredJsonInput,
  getStoredTemplates,
  setStoredJsonInput,
  setStoredTemplates,
} from "./lib/storage";

export default function App() {
  // call all handelbars.js helper functions
  registerHelpers();

  const [jsonInput, setJsonInput] = useState(getStoredJsonInput);
  const [templates, setTemplates] = useState(getStoredTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState("Classic");
  const [showModal, setShowModal] = useState(false);
  const [invoiceHTML, setInvoiceHTML] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  // renders the pdf's html in browser
  const renderInvoice = () => {
    try {
      const { code } = templates.find(
        (template) => template.name === selectedTemplate
      );
      const template = Handlebars.compile(code);
      const data = JSON.parse(jsonInput);
      const html = template(data);
      const safeHTML = sanitizeHTML(html);
      setInvoiceHTML(safeHTML);
    } catch (err) {
      setJsonError("Please enter all required fields in the template");
    }
  };

  // download pdf
  const downloadPDF = () => {
    const opt = {
      margin: 8,
      filename: "purchase-order.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: {
        scale: 2,
        useCORS: true, // Required for external logo images
        allowTaint: true, // Allow cross-origin image rendering
        logging: true,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "p" },
    };

    const element = document.getElementById("invoice");
    html2pdf().set(opt).from(element).save();
  };

  // checks if the input JSON is valid or not
  function isJsonString(jsonString) {
    try {
      const o = JSON.parse(jsonString);
      if (o && typeof o === "object") return true;
    } catch (e) {}
    return false;
  }

  // sanitize HTML using DOMPurify
  function sanitizeHTML(htmlContent) {
    return DOMPurify.sanitize(htmlContent, {
      ALLOWED_ATTR: ["style", "src", "alt"],
    });
  }

  // click outside to close fn
  const handleClickOutside = (event) => {
    if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
      setSidebarOpen(false);
    }
  };

  // checks if the JSON is valid and then generate live pdf preview
  useEffect(() => {
    if (!jsonInput.length > 0) {
      setInvoiceHTML(`<h1>Enter your JSON for Generating the Invoice.</h1>`);
      setJsonError("");
      return;
    }
    const isValidJSON = isJsonString(jsonInput);
    if (isValidJSON) {
      setJsonError("");
      renderInvoice();
    } else {
      setJsonError("Invalid JSON format");
    }
  }, [selectedTemplate, jsonInput]);

  // click outside-to-close event listeners
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // stores the user input JSON to localStorage
  useEffect(() => {
    setStoredJsonInput(jsonInput);
  }, [jsonInput]);

  // stores the templates to localStorage
  useEffect(() => {
    setStoredTemplates(templates);
  }, [templates]);

  return (
    <div className="flex min-h-screen bg-main">
      <Sidebar sidebarRef={sidebarRef} isSidebarOpen={isSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Header
          setSidebarOpen={setSidebarOpen}
          isSidebarOpen={isSidebarOpen}
          downloadPDF={downloadPDF}
        />

        {/* main */}
        <div className="flex flex-col lg:flex-row justify-between">
          <div className="lg:flex-1/3 2xl:flex-1/2 p-6 space-y-6">
            {/* select template to be applied */}
            <SelectInvoiceTemplate
              selectedTemplate={selectedTemplate}
              setSelectedTemplate={setSelectedTemplate}
              templates={templates}
              setShowModal={setShowModal}
            />
            {/* input JSON for populating template */}
            <InputJSON
              jsonInput={jsonInput}
              setJsonInput={setJsonInput}
              jsonError={jsonError}
            />
          </div>
          {/* in-browser pdf preview */}
          <PreviewPDF invoiceHTML={invoiceHTML} />
        </div>
      </div>

      {/* Modal pop-up */}
      {showModal && (
        <CreateTemplateModal
          templates={templates}
          setTemplates={setTemplates}
          setSelectedTemplate={setSelectedTemplate}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* Mobile sidebar bg-overlay*/}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/15 z-20 xl:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
