import Handlebars from "handlebars";

export function registerHelpers() {
  Handlebars.registerHelper("calcTotal", (qty, unitPrice, discountPct) => {
    const total = qty * unitPrice * (1 - discountPct / 100);
    return total.toFixed(2);
  });

}
