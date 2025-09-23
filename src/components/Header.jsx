import { FileText, Download, Menu } from "lucide-react";

function Header({ setSidebarOpen, isSidebarOpen, downloadPDF }) {
  return (
    <div className="flex items-center justify-between p-6 bg-header border-b border-light">
      <div className="flex items-center gap-4">
        <button
          className="xl:hidden"
          onClick={() => setSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={24} className="text-text-primary" />
        </button>

        <div className="w-8 h-8 rounded flex items-center justify-center bg-primary">
          <FileText size={18} className="text-white" />
        </div>

        <h2 className="text-xl font-semibold text-text-primary">
          Create Invoice
        </h2>
      </div>

      <button
        className="theme-button-primary flex items-center gap-2"
        onClick={downloadPDF}
      >
        <Download size={16} />
        Download as PDF
      </button>
    </div>
  );
}

export default Header;
