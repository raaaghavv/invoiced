function PreviewPDF({ invoiceHTML }) {
  return (
    <div className="hide-scrollbar lg:flex-2/3 2xl:flex-1/2 invoice-preview max-w-[800px] bg-white shadow mx-auto">
      <div
        id="invoice"
        className="aspect-[210/297] p-4"
        dangerouslySetInnerHTML={{ __html: invoiceHTML }}
      />
    </div>
  );
}

export default PreviewPDF;
