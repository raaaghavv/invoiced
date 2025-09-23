import { FileText, Package } from "lucide-react";

function Sidebar({ sidebarRef, isSidebarOpen }) {
  const sidebarItems = [
    { icon: FileText, label: "Invoices", active: false },
    { icon: Package, label: "Manage Templates", active: false },
  ];

  return (
    <div
      ref={sidebarRef}
      className={`
        fixed xl:relative w-64 min-h-screen flex flex-col z-30
        transition-transform duration-300 ease-in-out
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full xl:translate-x-0"
        }
        bg-sidebar border-r border-light
      `}
    >
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded flex items-center justify-center bg-primary">
            <FileText size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-text-primary">Invoiced</h1>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4">
        <div className="mb-6">
          <h3 className="text-xs font-medium mb-3 uppercase tracking-wide text-text-muted">
            Navigation
          </h3>
          <nav className="space-y-1">
            {sidebarItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors
                  ${
                    item.active
                      ? "text-primary bg-primary-light"
                      : "text-text-secondary"
                  }
                `}
              >
                <item.icon size={16} />
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-medium mb-3 uppercase tracking-wide text-text-muted">
            Create
          </h3>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors text-primary bg-primary-light"
          >
            <FileText size={16} />
            Create Invoice
          </a>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
