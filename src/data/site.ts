/** Компанийн мэдээлэл. Хоосон бол сайт "Мэдээлэл удахгүй" гэж харуулна. Админ самбараас дарж бичигдэнэ. */
const env = (v?: string) => (v && v.trim() ? v.trim() : null);

export type Contact = { phone: string | null; email: string | null; facebook: string | null; messenger: string | null; address: string | null; hours: string | null; mapsEmbed: string | null };
export const defaultContact: Contact = {
  phone: env(process.env.NEXT_PUBLIC_PHONE), email: env(process.env.NEXT_PUBLIC_EMAIL),
  facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL), messenger: env(process.env.NEXT_PUBLIC_MESSENGER_URL),
  address: env(process.env.NEXT_PUBLIC_ADDRESS), hours: env(process.env.NEXT_PUBLIC_HOURS), mapsEmbed: env(process.env.NEXT_PUBLIC_MAPS_EMBED_URL),
};
export const siteUrl = env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000";

export const nav = [
  { href: "/", label: "Нүүр" },
  { href: "/#viewer", label: "3D ЗАГВАР" },
  { href: "/#specs", label: "Хэмжээ ба үзүүлэлт" },
  { href: "/#how", label: "Хэрхэн ажилладаг вэ?" },
  { href: "/#price", label: "Үнэ" },
  { href: "/#contact", label: "Холбоо барих" },
];
