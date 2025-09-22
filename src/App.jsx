import React, { useState } from "react";
import CreateTemplateModal from "./components/CreateTemplateModal";
import Handlebars from "handlebars";
import { registerHelpers } from "./handlebars/helpers";

export default function App() {
  registerHelpers();

  const [jsonInput, setJsonInput] = useState(`{
  "company": {
    "name": "ManufApp Pvt Ltd",
    "address": "12 Factory Lane, Jaipur, India",
    "logoUrl": "/assets/logo.png"
  },
  "po": {
    "number": "PO-2025-001",
    "date": "2025-09-18",
    "vendor": {
      "name": "Acme Components",
      "address": "22 Vendor St, Mumbai"
    },
    "items": [
      {
        "sku": "SKU-001",
        "desc": "CNC Spindle",
        "qty": 2,
        "uom": "Nos",
        "unitPrice": 25000,
        "discountPct": 5
      },
      {
        "sku": "SKU-002",
        "desc": "Linear Guide",
        "qty": 10,
        "uom": "Nos",
        "unitPrice": 1200,
        "discountPct": 0
      }
    ],
    "headerDiscountPct": 2,
    "taxPct": 18,
    "notes": "Delivery in 4 weeks. Quote valid for 30 days."
  }
}`);

  const [templates, setTemplates] = useState([
    {
      name: "Default",
      code: `<header>
  <div>
    <h2>{{company.name}}</h2>
    <p>{{company.address}}</p>
  </div>
  <div>
    <img src="{{company.logoUrl}}" alt="Company Logo" />
  </div>
</header>

<section>
  <h3>Purchase Order</h3>
  <p><strong>PO Number:</strong> {{po.number}}</p>
  <p><strong>PO Date:</strong> {{po.date}}</p>
  <p><strong>Vendor:</strong> {{po.vendor.name}}, {{po.vendor.address}}</p>

  <table border="1" cellspacing="0" cellpadding="5">
    <thead>
      <tr>
        <th>SKU</th>
        <th>Description</th>
        <th>Qty</th>
        <th>UOM</th>
        <th>Unit Price</th>
        <th>Discount %</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      {{#each po.items}}
        <tr>
          <td>{{sku}}</td>
          <td>{{desc}}</td>
          <td>{{qty}}</td>
          <td>{{uom}}</td>
          <td>{{unitPrice}}</td>
          <td>{{discountPct}}</td>
          <td>{{calcTotal qty unitPrice discountPct}}</td>
        </tr>
      {{/each}}
    </tbody>
  </table>

  <p><strong>Header Discount %:</strong> {{po.headerDiscountPct}}</p>
  <p><strong>Tax %:</strong> {{po.taxPct}}</p>
  <p><strong>Notes:</strong> {{po.notes}}</p>
</section>`,
    },
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState("Default");

  const [showModal, setShowModal] = useState(false);
  const [templateMode, setTemplateMode] = useState("");
  const [htmlTemplate, setHtmlTemplate] = useState("");
  const [newTemplateName, setNewTemplateName] = useState("");

  const generatePDF = () => {
    try {
      const { code } = templates.find(
        (template) => template.name === selectedTemplate
      );
      const template = Handlebars.compile(code);
      const data = JSON.parse(jsonInput);
      const html = template(data);
      console.log(html);
    } catch (err) {
      console.error("Invalid JSON input:", err);
    }
  };

  return (
    <div className="flex-1 p-6 overflow-auto bg-gray-50 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Create Invoice</h2>
        <button className="bg-indigo-500 text-white px-4 py-2 rounded">
          Download
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4 space-y-2">
        <label className="block font-medium">Invoice Template</label>
        <select
          value={selectedTemplate}
          onChange={(e) => setSelectedTemplate(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        >
          {templates.map((tpl, idx) => (
            <option key={idx} value={tpl.name}>
              {tpl.name}
            </option>
          ))}
        </select>
        <button
          className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
          onClick={() => setShowModal(true)}
        >
          Create New Template
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2 font-medium">Input JSON</label>
        <textarea
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          rows={15}
          className="w-full border rounded p-2 font-mono text-sm"
        />
      </div>

      <button onClick={generatePDF}>generate</button>

      {showModal && (
        <CreateTemplateModal
          setTemplateMode={setTemplateMode}
          setNewTemplateName={setNewTemplateName}
          setHtmlTemplate={setHtmlTemplate}
          setShowModal={setShowModal}
          templateMode={templateMode}
          newTemplateName={newTemplateName}
          htmlTemplate={htmlTemplate}
          setTemplates={setTemplates}
          templates={templates}
          setSelectedTemplate={setSelectedTemplate}
        />
      )}
    </div>
  );
}
