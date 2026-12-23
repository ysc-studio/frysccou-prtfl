export const PHONE = "5491167672197";
export const EMAIL = "franespindola71@gmail.com";

export const whatsapp = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
