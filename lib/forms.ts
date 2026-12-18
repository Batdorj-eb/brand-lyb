export type RegisterFields = {
  storeName: string;
  ownerName: string;
  phone: string;
  email: string;
  password: string;
  about: string;
  bankName: string;
  accountNumber: string;
};

export type RegisterErrors = Partial<Record<keyof RegisterFields, string>>;

export const emptyRegisterFields: RegisterFields = {
  storeName: "",
  ownerName: "",
  phone: "",
  email: "",
  password: "",
  about: "",
  bankName: "",
  accountNumber: "",
};

export function validateRegister(fields: RegisterFields, message: RegisterErrors): RegisterErrors {
  const errors: RegisterErrors = {};
  if (!fields.storeName.trim()) errors.storeName = message.storeName;
  if (!fields.ownerName.trim()) errors.ownerName = message.ownerName;
  if (!/^\d{8,}$/.test(fields.phone.replace(/\s|-/g, ""))) errors.phone = message.phone;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = message.email;
  if (fields.password.length < 6) errors.password = message.password;
  if (!fields.bankName.trim()) errors.bankName = message.bankName;
  if (!/^\d{6,22}$/.test(fields.accountNumber.replace(/[\s-]/g, ""))) errors.accountNumber = message.accountNumber;
  return errors;
}

export function safeAdminNext(value: string | null) {
  if (!value || !value.startsWith("/admin") || value.startsWith("//") || value.startsWith("/admin/login")) return "/admin";
  return value;
}
