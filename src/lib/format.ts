/**
 * Format a number in Indian Rupee (INR) comma-grouping style, e.g. ₹1,45,000
 */
export function formatINR(amount: number, includeDecimals = false): string {
  const rounded = includeDecimals ? amount : Math.round(amount);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: includeDecimals ? 2 : 0,
    maximumFractionDigits: includeDecimals ? 2 : 0,
  }).format(rounded);
}

/**
 * Validate Indian PAN card format (e.g. ABCDE1234F)
 */
export function isValidPAN(pan: string): boolean {
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.trim().toUpperCase());
}

/**
 * Mask PAN for safe storage/display (e.g. ABCDE1234F -> AB*****34F)
 */
export function maskPAN(pan: string): string {
  const clean = pan.trim().toUpperCase();
  if (clean.length !== 10) return clean;
  return `${clean.slice(0, 2)}*****${clean.slice(7)}`;
}

/**
 * Validate Indian GSTIN format (15 characters)
 */
export function isValidGSTIN(gstin: string): boolean {
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
    gstin.trim().toUpperCase()
  );
}

/**
 * Check insured delivery serviceability by 6-digit Indian pincode
 */
export function checkInsuredDelivery(pincode: string): {
  valid: boolean;
  serviceable: boolean;
  estimatedDays: string;
  courier: string;
  message: string;
} {
  const clean = pincode.trim();
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return {
      valid: false,
      serviceable: false,
      estimatedDays: "",
      courier: "",
      message: "Please enter a valid 6-digit Indian pincode.",
    };
  }

  // Surat & South Gujarat (394xxx, 395xxx, 396xxx)
  if (/^39[456]/.test(clean)) {
    return {
      valid: true,
      serviceable: true,
      estimatedDays: "1–2 Business Days (Same-Day Hand Delivery in Surat)",
      courier: "Sequel Logistics Insured Vault",
      message: "100% Insured Vault Delivery available via Sequel Logistics.",
    };
  }

  // Major Metros & Tier-1/2 Cities
  return {
    valid: true,
    serviceable: true,
    estimatedDays: "3–5 Business Days",
    courier: "BlueDart / Sequel Insured Air Transit",
    message: "100% Insured Air Transit with tamper-proof vault packaging & OTP handover.",
  };
}
