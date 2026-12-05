/**
 * Эвхэгдэх механизмын кинематик (үйлдвэрийн бичлэгт тулгуурласан тоймлосон загвар).
 *
 * Хажуугийн хана бүр 2 холбоосоос (Z-эвхээс) тогтоно: шалны ирмэгт нэг, дээврийн ирмэгт нөгөө шарнир,
 * дунд нь шарнир. Төгсгөлөөс харахад X / "хайч" хэлбэр үүснэ. Дээвэр шалтай зэрэгцээ дээш өргөгдөнө:
 *   дээврийн өндөр = H · cos(θ)  (θ — холбоос босоо чиглэлээс хазайх өнцөг)
 * Эвхэгдсэн зузаан = шал + 2 холбоос + дээвэр = 4 давхарга × 8,5 см = 34 см (өгөгдсөн утгатай таарна).
 * Төгсгөлийн хананууд шалны шарнираар эргэж босно (эвхсэн үед гадагш хэвтэнэ — энэ нь баталгаажаагүй таамаг).
 */
export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const smooth = (x: number) => { const t = clamp01(x); return t * t * (3 - 2 * t); };
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

export const T = {
  linkStart: 0.08, linkEnd: 0.58,
  backStart: 0.6, backEnd: 0.78,
  frontStart: 0.8, frontEnd: 0.96,
};

export function pose(p: number, theta0: number) {
  const theta = theta0 * (1 - smooth(seg(p, T.linkStart, T.linkEnd)));
  const back = smooth(seg(p, T.backStart, T.backEnd)); // 0 = хэвтсэн, 1 = босоо
  const front = smooth(seg(p, T.frontStart, T.frontEnd));
  // Төгсгөлийн хананууд эхлээд гадагш хэвтэж (шалны үргэлжлэл), шалны шарниртай босно
  return { theta, backAngle: -(Math.PI / 2) * (1 - back), frontAngle: (Math.PI / 2) * (1 - front) };
}

export const STAGES = [
  { n: 1, title: "Эвхэгдсэн тээврийн төлөв", text: "Модуль хавтгай, нягт байдалтай — тээвэрлэхэд бэлэн.", from: 0 },
  { n: 2, title: "Гадна хавтангууд нээгдэж эхэлнэ", text: "Дээврийн хавтан шалнаас дээш өргөгдөж эхэлнэ.", from: 0.08 },
  { n: 3, title: "X хэлбэрийн механизм сунана", text: "Хажуугийн хана хайчин хэлбэрээр шулуун болж байна.", from: 0.25 },
  { n: 4, title: "Хажуугийн хэсгүүд өрөө болгон дэлгэгдэнэ", text: "Хана босоо болж, дээвэр бүрэн өндөрт гарна.", from: 0.45 },
  { n: 5, title: "Дотоод хана, тааз, шал харагдана", text: "Төгсгөлийн хананууд шалны шарнираар босно.", from: 0.62 },
  { n: 6, title: "Бүрэн дэлгэсэн байшин", text: "Цонх, хаалгатай битүү өрөө бэлэн болсон.", from: 0.96 },
] as const;

export const stageOf = (p: number) => {
  let s = 0;
  for (let i = 0; i < STAGES.length; i++) if (p >= STAGES[i].from - 1e-6) s = i;
  return s;
};
