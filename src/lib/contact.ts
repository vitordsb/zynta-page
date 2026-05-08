export const CONTACT = {
  whatsappNumber: "5511999060543",
  whatsappDisplay: "(11) 99906-0543",
  instagram: "zynta.ecossistema",
  instagramUrl: "https://instagram.com/zynta.ecossistema",
};

export function whatsappLink(message?: string) {
  const text = message ?? "Olá, Zynta! Quero entender como o ecossistema pode ajudar minha empresa.";
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
