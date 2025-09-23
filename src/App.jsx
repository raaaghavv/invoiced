import React, { useState } from "react";
import CreateTemplateModal from "./components/CreateTemplateModal";
import Handlebars from "handlebars";
import { registerHelpers } from "./handlebars/helpers";
import html2pdf from "html2pdf.js";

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
      code: `<style>
  body { font-family: 'Helvetica Neue', Arial, sans-serif; color:#333; }
  header { display:flex; justify-content:space-between; margin-bottom:20px; }
  h1 { font-size:22px; margin:0; }
  .meta p { margin:0 0 4px 0; }

  .bill-boxes { display:flex; gap:20px; margin-bottom:20px; }
  .bill-card {
    flex:1;
    background:#f7f7f7;
    padding:12px 16px;
    border-radius:6px;
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
  }
  .bill-text p { margin:0 0 4px 0; }
  .bill-logo img { width:80px; height:auto; object-fit:contain; }

  table {
    width:100%;
    border-collapse:collapse;
    margin-bottom:30px;
    font-size:14px;
  }
  thead tr { background:#222; color:#fff; }
  th, td {
    padding:8px;
    border-bottom:1px solid #ddd;
    text-align:left;
  }

  .totals { width:320px; margin-left:auto; font-size:14px; }
  .totals p { display:flex; justify-content:space-between; margin:4px 0; }
  .grand { font-size:18px; font-weight:bold; border-top:1px solid #999; padding-top:6px; }

  .notes { margin-top:30px; font-size:14px; }
</style>

<header>
  <div>
    <h1>Purchase Order {{po.number}}</h1>
    <div class="meta">
      <p><strong>Date:</strong> {{po.date}}</p>
    </div>
  </div>
</header>

<div class="bill-boxes">
  <!-- Billed By -->
  <div class="bill-card">
    <div class="bill-text">
      <p><strong>Billed By</strong></p>
      <p>{{company.name}}</p>
      <p>{{company.address}}</p>
    </div>
    <div class="bill-logo">
      <img src="{{company.logoUrl}}" alt="Company Logo" />
    </div>
  </div>

  <!-- Billed To -->
  <div class="bill-card">
    <div class="bill-text">
      <p><strong>Billed To</strong></p>
      <p>{{po.vendor.name}}</p>
      <p>{{po.vendor.address}}</p>
    </div>
  </div>
</div>

<table>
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

<div class="totals">
  <p><span>Subtotal</span>
     <span>{{subtotal po.items}}</span></p>
  <p><span>Header Discount ({{po.headerDiscountPct}}%)</span>
     <span>-{{headerDiscountAmount po.items po.headerDiscountPct}}</span></p>
  <p><span>Tax ({{po.taxPct}}%)</span>
     <span>{{taxAmount po.items po.headerDiscountPct po.taxPct}}</span></p>
  <p class="grand"><span>Grand Total</span>
     <span>{{grandTotal po.items po.headerDiscountPct po.taxPct}}</span></p>
</div>

<div class="notes">
  <p><strong>Notes:</strong></p>
  <p>{{po.notes}}</p>
</div>

`,
    },
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState("Default");

  const [showModal, setShowModal] = useState(false);
  const [templateMode, setTemplateMode] = useState("");
  const [htmlTemplate, setHtmlTemplate] = useState("");
  const [newTemplateName, setNewTemplateName] = useState("");

  const [invoiceHTML, setInvoiceHTML] = useState("");

  const renderInvoice = () => {
    try {
      const { code } = templates.find(
        (template) => template.name === selectedTemplate
      );
      const template = Handlebars.compile(code);
      const data = JSON.parse(jsonInput);
      const html = template(data);
      setInvoiceHTML(html);
    } catch (err) {
      console.error("Invalid JSON input:", err);
    }
  };
  const downloadPDF = () => {
    const opt = {
      margin: 8,
      filename: "invoice.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "p" },
    };

    const element = document.getElementById("invoice");
    html2pdf().set(opt).from(element).save();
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

      <button onClick={renderInvoice}>generate</button>
      <button onClick={downloadPDF}>download</button>

      <div
        id="invoice"
        dangerouslySetInnerHTML={{ __html: invoiceHTML }}
        style={{ padding: "10px" }}
      ></div>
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
