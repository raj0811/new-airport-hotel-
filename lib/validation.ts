export type OrderDetails = {
  type: "delivery" | "pickup";
  name: string;
  phone: string;
  address: string;
  landmark: string;
  pickupTime: string;
};
export type OrderErrors = Partial<Record<"name" | "phone" | "address", string>>;

/** Returns the 10-digit Indian mobile number, or null. */
export function normaliseMobile(value: string) {
  let d = value.replace(/[\s\-()]/g, "").replace(/^\+91/, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validateOrder(o: OrderDetails): OrderErrors {
  const errors: OrderErrors = {};
  if (o.name.trim().length < 2) errors.name = "Enter your name.";
  if (!normaliseMobile(o.phone)) errors.phone = "Enter a 10-digit mobile number.";
  if (o.type === "delivery" && o.address.trim().length < 10) errors.address = "Enter the full delivery address.";
  return errors;
}
