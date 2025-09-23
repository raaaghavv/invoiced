export const templateData = [
  {
    name: "Classic",
    code: `<header style="display:flex;justify-content:space-between;margin-bottom:20px;">
    <div>
      <h1 style="font-size:22px;margin:0;"><strong>PO Number:</strong> {{po.number}}</h1>
      <div>
        <p style="margin:0 0 4px 0;"><strong>Date:</strong> {{po.date}}</p>
      </div>
    </div>
  </header>

  <div style="display:flex;gap:20px;margin-bottom:20px;">
    <!-- Billed By -->
    <div style="flex:1;background:#f7f7f7;padding:12px 16px;border-radius:6px;
                display:flex;gap:10px;align-items:flex-start;">
      <div>
        <img src="{{company.logoUrl}}" alt="Company Logo"
             style="width:80px;height:auto;object-fit:contain;" />
      </div>
      <div>
        <p style="margin:0 0 4px 0;"><strong>Billed By</strong></p>
        <p style="margin:0 0 4px 0;">{{company.name}}</p>
        <p style="margin:0 0 4px 0;">{{company.address}}</p>
      </div>
    </div>

    <!-- Billed To -->
    <div style="flex:1;background:#f7f7f7;padding:12px 16px;border-radius:6px;
                display:flex;justify-content:space-between;align-items:flex-start;">
      <div>
        <p style="margin:0 0 4px 0;"><strong>Billed To</strong></p>
        <p style="margin:0 0 4px 0;">{{po.vendor.name}}</p>
        <p style="margin:0 0 4px 0;">{{po.vendor.address}}</p>
      </div>
    </div>
  </div>

  <table style="width:100%;border-collapse:collapse;margin-bottom:30px;font-size:14px;">
    <thead>
      <tr style="background:#222;color:#fff;">
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">SKU</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">Description</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">Qty</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">UOM</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">Unit Price</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">Discount %</th>
        <th style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">Total</th>
      </tr>
    </thead>
    <tbody>
      {{#each po.items}}
      <tr>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{sku}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{desc}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{qty}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{uom}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{unitPrice}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">{{discountPct}}</td>
        <td style="padding:8px;border-bottom:1px solid #ddd;text-align:left;">
          {{calcTotal qty unitPrice discountPct}}
        </td>
      </tr>
      {{/each}}
    </tbody>
  </table>

  <div style="width:320px;margin-left:auto;font-size:14px;">
    <p style="display:flex;justify-content:space-between;margin:4px 0;">
      <span>Subtotal</span>
      <span>{{subtotal po.items}}</span>
    </p>
    <p style="display:flex;justify-content:space-between;margin:4px 0;">
      <span>Header Discount ({{po.headerDiscountPct}}%)</span>
      <span>-{{headerDiscountAmount po.items po.headerDiscountPct}}</span>
    </p>
    <p style="display:flex;justify-content:space-between;margin:4px 0;">
      <span>Tax ({{po.taxPct}}%)</span>
      <span>{{taxAmount po.items po.headerDiscountPct po.taxPct}}</span>
    </p>
    <p style="display:flex;justify-content:space-between;margin:4px 0;
              font-size:18px;font-weight:bold;border-top:1px solid #999;padding-top:6px;">
      <span>Grand Total</span>
      <span>{{grandTotal po.items po.headerDiscountPct po.taxPct}}</span>
    </p>
  </div>

  <div style="margin-top:30px;font-size:14px;">
    <p><strong>Notes:</strong></p>
    <p>{{po.notes}}</p>
  </div>`,
  },
  {
    name: "Modern Blue",
    code: `<div style="border-left:4px solid #2563eb;padding-left:20px;margin-bottom:25px;">
    <h1 style="font-size:28px;margin:0;color:#1e40af;font-weight:300;">
      Purchase Order
    </h1>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;">
      <div>
        <p style="margin:8px 0 0 0;font-size:18px;color:#6b7280;">
          <strong>{{po.number}}</strong>
        </p>
        <p style="margin:4px 0 0 0;color:#6b7280;">{{po.date}}</p>
      </div>
      <img src="{{company.logoUrl}}" alt="Company Logo"
           style="width:100px;height:auto;object-fit:contain;" />
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-bottom:30px;">
    <div>
      <div style="border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:12px;">
        <h3 style="margin:0;color:#1e40af;font-size:16px;">FROM</h3>
      </div>
      <div style="color:#374151;">
        <p style="margin:0 0 6px 0;font-weight:600;">{{company.name}}</p>
        <p style="margin:0;line-height:1.5;">{{company.address}}</p>
      </div>
    </div>
    
    <div>
      <div style="border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:12px;">
        <h3 style="margin:0;color:#1e40af;font-size:16px;">TO</h3>
      </div>
      <div style="color:#374151;">
        <p style="margin:0 0 6px 0;font-weight:600;">{{po.vendor.name}}</p>
        <p style="margin:0;line-height:1.5;">{{po.vendor.address}}</p>
      </div>
    </div>
  </div>

  <div style="border-radius:8px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <thead>
        <tr style="background:linear-gradient(135deg, #2563eb, #1d4ed8);color:#fff;">
          <th style="padding:12px 16px;text-align:left;font-weight:500;">SKU</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">Description</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">Qty</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">UOM</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">Unit Price</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">Discount %</th>
          <th style="padding:12px 16px;text-align:left;font-weight:500;">Total</th>
        </tr>
      </thead>
      <tbody>
        {{#each po.items}}
        <tr style="border-bottom:1px solid #e5e7eb;background:{{#if @odd}}#f9fafb{{else}}#fff{{/if}};">
          <td style="padding:12px 16px;color:#374151;">{{sku}}</td>
          <td style="padding:12px 16px;color:#374151;">{{desc}}</td>
          <td style="padding:12px 16px;color:#374151;">{{qty}}</td>
          <td style="padding:12px 16px;color:#374151;">{{uom}}</td>
          <td style="padding:12px 16px;color:#374151;">{{unitPrice}}</td>
          <td style="padding:12px 16px;color:#374151;">{{discountPct}}</td>
          <td style="padding:12px 16px;color:#374151;font-weight:500;">
            {{calcTotal qty unitPrice discountPct}}
          </td>
        </tr>
        {{/each}}
      </tbody>
    </table>
  </div>

  <div style="display:flex;justify-content:flex-end;margin-top:25px;">
    <div style="background:#f8fafc;border-radius:8px;padding:20px;min-width:350px;
                border-left:4px solid #2563eb;">
      <div style="space-y:2;">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:#6b7280;">
          <span>Subtotal</span>
          <span>{{subtotal po.items}}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:#6b7280;">
          <span>Header Discount ({{po.headerDiscountPct}}%)</span>
          <span>-{{headerDiscountAmount po.items po.headerDiscountPct}}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;color:#6b7280;">
          <span>Tax ({{po.taxPct}}%)</span>
          <span>{{taxAmount po.items po.headerDiscountPct po.taxPct}}</span>
        </div>
        <div style="border-top:2px solid #2563eb;padding-top:12px;margin-top:12px;
                    display:flex;justify-content:space-between;font-size:18px;
                    font-weight:700;color:#1e40af;">
          <span>Grand Total</span>
          <span>{{grandTotal po.items po.headerDiscountPct po.taxPct}}</span>
        </div>
      </div>
    </div>
  </div>

  <div style="margin-top:40px;padding:20px;background:#f1f5f9;border-radius:8px;
              border-left:4px solid #64748b;">
    <h4 style="margin:0 0 10px 0;color:#475569;font-size:16px;">Additional Notes</h4>
    <p style="margin:0;color:#64748b;line-height:1.6;">{{po.notes}}</p>
  </div>`,
  },
  {
    name: "Corporate Green",
    code: `<div style="background:#ffffff;border:1px solid #e5e5e5;">
  <div style="background:linear-gradient(135deg, #059669, #047857);color:#fff;
              padding:25px 30px;position:relative;overflow:hidden;">
    <div style="position:absolute;top:-20px;right:-20px;width:100px;height:100px;
                background:rgba(255,255,255,0.1);border-radius:50%;"></div>
    <div style="position:absolute;bottom:-30px;right:100px;width:60px;height:60px;
                background:rgba(255,255,255,0.08);border-radius:50%;"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;position:relative;">
      <div>
        <h1 style="margin:0;font-size:24px;font-weight:600;letter-spacing:-0.025em;">
          PURCHASE ORDER
        </h1>
        <div style="margin-top:8px;display:flex;gap:30px;">
          <div>
            <span style="font-size:12px;opacity:0.9;">PO NUMBER</span>
            <p style="margin:2px 0 0 0;font-size:18px;font-weight:500;">{{po.number}}</p>
          </div>
          <div>
            <span style="font-size:12px;opacity:0.9;">DATE</span>
            <p style="margin:2px 0 0 0;font-size:18px;font-weight:500;">{{po.date}}</p>
          </div>
        </div>
      </div>
      <img src="{{company.logoUrl}}" alt="Company Logo"
           style="width:90px;height:auto;object-fit:contain;" />
    </div>
  </div>

  <div style="padding:30px;">
    <div style="display:flex;gap:40px;margin-bottom:35px;">
      <div style="flex:1;">
        <div style="border:2px solid #d1fae5;border-radius:8px;padding:20px;background:#f0fdf4;">
          <div style="display:flex;align-items:center;margin-bottom:15px;">
            <div style="width:6px;height:6px;background:#059669;border-radius:50%;margin-right:8px;"></div>
            <h3 style="margin:0;color:#065f46;font-size:14px;font-weight:600;text-transform:uppercase;
                       letter-spacing:0.05em;">Billed By</h3>
          </div>
          <div style="display:flex;gap:15px;align-items:flex-start;">
            <div>
              <p style="margin:0 0 4px 0;font-weight:600;color:#374151;">{{company.name}}</p>
              <p style="margin:0;color:#6b7280;line-height:1.5;">{{company.address}}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div style="flex:1;">
        <div style="border:2px solid #e5e7eb;border-radius:8px;padding:20px;background:#fafafa;">
          <div style="display:flex;align-items:center;margin-bottom:15px;">
            <div style="width:6px;height:6px;background:#6b7280;border-radius:50%;margin-right:8px;"></div>
            <h3 style="margin:0;color:#374151;font-size:14px;font-weight:600;text-transform:uppercase;
                       letter-spacing:0.05em;">Billed To</h3>
          </div>
          <div>
            <p style="margin:0 0 4px 0;font-weight:600;color:#374151;">{{po.vendor.name}}</p>
            <p style="margin:0;color:#6b7280;line-height:1.5;">{{po.vendor.address}}</p>
          </div>
        </div>
      </div>
    </div>

    <div style="border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;margin-bottom:30px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#f8f9fa;">
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              SKU
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              Description
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              Qty
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              UOM
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              Unit Price
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              Discount %
            </th>
            <th style="padding:16px;text-align:left;font-weight:600;color:#374151;border-bottom:2px solid #e5e7eb;">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {{#each po.items}}
          <tr style="border-bottom:1px solid #f3f4f6;">
            <td style="padding:14px 16px;color:#374151;">{{sku}}</td>
            <td style="padding:14px 16px;color:#374151;">{{desc}}</td>
            <td style="padding:14px 16px;color:#374151;">{{qty}}</td>
            <td style="padding:14px 16px;color:#374151;">{{uom}}</td>
            <td style="padding:14px 16px;color:#374151;">{{unitPrice}}</td>
            <td style="padding:14px 16px;color:#374151;">{{discountPct}}</td>
            <td style="padding:14px 16px;color:#374151;font-weight:500;">
              {{calcTotal qty unitPrice discountPct}}
            </td>
          </tr>
          {{/each}}
        </tbody>
      </table>
    </div>

    <div style="display:flex;justify-content:flex-end;">
      <div style="background:#ffffff;border:2px solid #059669;border-radius:8px;
                  padding:25px;min-width:380px;">
        <div style="border-bottom:1px solid #d1fae5;padding-bottom:15px;margin-bottom:15px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;color:#6b7280;">
            <span>Subtotal</span>
            <span>{{subtotal po.items}}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:10px;color:#6b7280;">
            <span>Header Discount ({{po.headerDiscountPct}}%)</span>
            <span>-{{headerDiscountAmount po.items po.headerDiscountPct}}</span>
          </div>
          <div style="display:flex;justify-content:space-between;color:#6b7280;">
            <span>Tax ({{po.taxPct}}%)</span>
            <span>{{taxAmount po.items po.headerDiscountPct po.taxPct}}</span>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:20px;
                    font-weight:700;color:#059669;">
          <span>GRAND TOTAL</span>
          <span>{{grandTotal po.items po.headerDiscountPct po.taxPct}}</span>
        </div>
      </div>
    </div>

    <div style="margin-top:35px;padding:25px;background:#f0fdf4;border-radius:8px;
                border-left:5px solid #10b981;">
      <h4 style="margin:0 0 12px 0;color:#065f46;font-size:16px;font-weight:600;">
        Additional Notes
      </h4>
      <p style="margin:0;color:#374151;line-height:1.6;">{{po.notes}}</p>
    </div>
  </div>
</div>`,
  },
];

export const fallback_PDF_HTML = `{
  "company": {
    "name": "ManufApp Pvt Ltd",
    "address": "12 Factory Lane, Jaipur, India",
    "logoUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxsy9tXrUezZqT0sZ0ReutAp_F2uKJtqKL_Q&s"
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
    "notes": "This is an example of this template."
  }
}`;
