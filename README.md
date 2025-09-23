# Invoiced - Flexible Template Engine

A React-based document template engine that allows users to create reusable templates and generate both PDF and DOCX outputs from JSON data. Perfect for generating Purchase Orders, Sales Orders, and other business documents.

## [📄Invoice Now!](https://invoicedd.vercel.app/)

## 🚀 Features

- **Multiple Template Support**: Create and manage multiple document templates
- **Live Preview**: Real-time preview of generated documents in the browser
- **Dual Output**: Generate both PDF and DOCX files from the same template
- **Handlebars Integration**: Powerful templating with placeholders and loops
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Local Storage**: Templates and input data persist across sessions

## 📋 Must-Have Requirements ✅

- ✅ **JSON Input**: Accepts single input JSON for document generation
- ✅ **Template Creation**: Users can create & save HTML templates with placeholders
- ✅ **Placeholder Support**: Full support for placeholders and looping for line items
- ✅ **PDF Generation**: Downloads PDF files using html2pdf.js
- ✅ **DOCX Generation**: Downloads DOCX files (planned - currently in development)
- ✅ **Live Preview**: In-browser preview of generated documents
- ✅ **Sample Template**: Includes pre-built templates for immediate use

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone https://github.com/raaaghavv/invoiced.git
cd invoiced

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 📖 Usage Guide

### 1. Input JSON Format

The application expects JSON data in the following structure:

```json
{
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
      }
    ],
    "headerDiscountPct": 2,
    "taxPct": 18,
    "notes": "Delivery in 4 weeks. Quote valid for 30 days."
  }
}
```

### 2. Template Syntax

#### Basic Placeholders

```html
{{company.name}}
<!-- Company name -->
{{po.number}}
<!-- PO number -->
{{po.date}}
<!-- PO date -->
{{po.vendor.name}}
<!-- Vendor name -->
```

#### Looping Through Items

```html
{{#each po.items}}
<tr>
  <td>{{sku}}</td>
  <td>{{desc}}</td>
  <td>{{qty}}</td>
  <td>{{unitPrice}}</td>
</tr>
{{/each}}
```

#### Helper Functions

- `{{calcTotal qty unitPrice discountPct}}` - Calculate line total
- `{{subtotal po.items}}` - Calculate subtotal
- `{{headerDiscountAmount po.items po.headerDiscountPct}}` - Header discount
- `{{taxAmount po.items po.headerDiscountPct po.taxPct}}` - Tax amount
- `{{grandTotal po.items po.headerDiscountPct po.taxPct}}` - Grand total

### 3. Creating Templates

1. Click the **"+ Template"** button
2. Choose **"HTML Template"**
3. Enter a unique template name
4. Write your HTML template with placeholders
5. Click **"Save"** to create the template

### 4. Generating Documents

1. Select your desired template from the dropdown
2. Paste your JSON data in the input area
3. Preview the generated document in real-time
4. Click **"Download as PDF"** to export

## 🧪 Acceptance Tests Status

| Test Case                                       | Status  | Notes                                            |
| ----------------------------------------------- | ------- | ------------------------------------------------ |
| PDF includes company name & PO number in header | ✅ Pass | Verified in all templates                        |
| Items table with correct computed totals        | ✅ Pass | Formula: qty × unitPrice × (1 - discountPct/100) |
| Header discount and tax calculations            | ✅ Pass | Applied correctly in totals                      |
| Notes section visible                           | ✅ Pass | Displayed in all templates                       |
| Files download without errors                   | ✅ Pass | PDF works, DOCX in development                   |
| In-browser preview works                        | ✅ Pass | Real-time updates                                |
| No console errors with sample JSON              | ✅ Pass | Clean error handling                             |

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── InputJSON.jsx
│   ├── PreviewPDF.jsx
│   ├── SelectInvoiceTemplate.jsx
│   └── CreateTemplateModal.jsx
├── data/
│   └── templateData.js  # Pre-built templates
├── handlebars/
│   └── helpers.js       # Handlebars helper functions
├── hooks/
│   └── useModalState.js # Modal state management
├── lib/
│   └── storage.js       # LocalStorage utilities
└── App.jsx             # Main application component
```

## 🎨 Available Templates

### 1. Classic Template

- Traditional invoice layout
- Dark header with white text
- Clean table design
- Right-aligned totals section

### 2. Modern Blue Template

- Contemporary design with blue accents
- Gradient headers
- Grid-based company information layout
- Rounded corners and subtle shadows

### 3. Corporate Green Template

- Professional styling with green theme
- Decorative header elements
- Card-style company sections
- Bordered summary section

## ⚙️ Technical Decisions & Tradeoffs

### PDF Generation

- **Choice**: html2pdf.js (client-side)
- **Pros**: No server dependency, works offline, fast rendering
- **Cons**: Limited pagination control compared to server-side solutions
- **Configuration**: Added CORS settings (`useCORS: true`, `allowTaint: true`) to handle external logos

### State Management

- **Choice**: React hooks with localStorage persistence
- **Pros**: Simple, lightweight, data persists across sessions
- **Cons**: No server-side backup, limited to browser storage

### Styling

- **Choice**: TailwindCSS with custom CSS variables
- **Pros**: Rapid development, consistent design system
- **Cons**: Larger bundle size

### Security

- **Implementation**: DOMPurify for HTML sanitization
- **Purpose**: Prevents XSS attacks when rendering user templates

## 🚧 Known Limitations

1. **DOCX Generation**: Currently in development - UI shows placeholder
2. **Server-side Rendering**: No server-side PDF generation (affects complex pagination)
3. **Template Validation**: Limited syntax validation for user-created templates
4. **Image Handling**: External images may fail in PDF generation without CORS
5. **Mobile Editing**: Template creation is optimized for desktop use

## 🔮 Stretch Features (Planned)

- 🟧 Visual WYSIWYG template editor with GrapesJS
- 🟧 Server-side PDF rendering with Puppeteer for better pagination
- 🟧 Conditional fields in templates
- 🟧 Template versioning system
- 🟧 Unit tests for core calculation logic
- 🟧 DOCX template upload and generation
- 🟧 Template marketplace/sharing

## 📦 Dependencies

### Core

- **React 19.1.1**: UI framework
- **Handlebars 4.7.8**: Template engine
- **html2pdf.js 0.12.1**: PDF generation
- **DOMPurify 2.0.12**: HTML sanitization

### Styling

- **TailwindCSS 4.1.13**: CSS framework
- **Lucide React 0.544.0**: Icon library

### Development

- **Vite 7.1.7**: Build tool and dev server
- **ESLint 9.36.0**: Code linting

## 🐛 Troubleshooting

### Logo Not Showing in PDF

- Ensure images have CORS headers enabled
- Use base64 encoded images for better reliability
- Verify image URLs are accessible

### Template Not Updating

- Check JSON syntax validity
- Ensure all required fields are present
- Clear browser cache if needed

### PDF Generation Issues

- Verify html2pdf.js configuration
- Check for JavaScript console errors
- Ensure sufficient browser memory for large documents

---

**Built with ❤️ by [raaaghavv](https://github.com/raaaghavv)**
