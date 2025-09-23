import Handlebars from "handlebars";

export function registerHelpers() {
  Handlebars.registerHelper("calcTotal", (qty, unitPrice, discountPct) => {
    const total = qty * unitPrice * (1 - discountPct / 100);
    return total.toFixed(2);
  });

  Handlebars.registerHelper("subtotal", (items) =>
    items.reduce(
      (sum, i) => sum + i.qty * i.unitPrice * (1 - i.discountPct / 100),
      0
    )
  );

  Handlebars.registerHelper("headerDiscountAmount", (items, discount) => {
    const sub = Handlebars.helpers.subtotal(items);
    return ((sub * discount) / 100).toFixed(2);
  });

  Handlebars.registerHelper("taxAmount", (items, discount, tax) => {
    const sub = Handlebars.helpers.subtotal(items);
    const afterDisc = sub * (1 - discount / 100);
    return ((afterDisc * tax) / 100).toFixed(2);
  });

  Handlebars.registerHelper("grandTotal", (items, discount, tax) => {
    const sub = Handlebars.helpers.subtotal(items);
    const afterDisc = sub * (1 - discount / 100);
    const taxAmt = (afterDisc * tax) / 100;
    return (afterDisc + taxAmt).toFixed(2);
  });

  Handlebars.registerHelper("formatCurrency", (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(val)
  );
}
