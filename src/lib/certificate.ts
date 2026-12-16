export type CertificateFormat = "electronic" | "pickup" | "delivery";

export type CertificateOrder = {
  amount: number;
  format: CertificateFormat;
};

export function validCertificateAmount(amount: number) {
  return Number.isSafeInteger(amount) && amount >= 500 && amount <= 500000;
}

export function parseCertificateOrder(amount: unknown, format: unknown): CertificateOrder | null {
  if (typeof amount !== "string" || !/^\d+$/.test(amount)) return null;
  if (format !== "electronic" && format !== "pickup" && format !== "delivery") return null;
  const value = Number(amount);
  return validCertificateAmount(value) ? { amount: value, format } : null;
}
