export const parseDOBFromSAID = (idNumber: string): string => {
  const digits = idNumber.replace(/\D/g, '');
  if (digits.length < 6) return '';

  const year = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const day = Number(digits.slice(4, 6));

  if (month < 1 || month > 12 || day < 1 || day > 31) return '';

  const currentYear = new Date().getFullYear() % 100;
  const fullYear = year > currentYear ? 1900 + year : 2000 + year;

  // Return ISO date string YYYY-MM-DD which is suitable for <input type="date"> value
  return `${fullYear.toString().padStart(4, '0')}-${digits.slice(2, 4)}-${digits.slice(4, 6)}`;
};

export default parseDOBFromSAID;
