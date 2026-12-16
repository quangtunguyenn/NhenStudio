export const site = {
  name: "Nhện Studio",
  phone: "0567037037",
  zalo: "https://zalo.me/0567037037",
  messenger: "https://m.me/nhenbeauty.bn",
  facebook: "https://www.facebook.com/nhenbeauty.bn",
  tiktok: "https://www.tiktok.com/@nhenstudio3",
  maps: "https://maps.app.goo.gl/pfrWEYGYdkjbRaGW7",
  mapsEmbed: "https://www.google.com/maps?q=Nh%E1%BB%87n+Studio+Qu%E1%BA%BF+V%C3%B5+B%E1%BA%AFc+Ninh&output=embed",
  offer: "899K",
  address: "Quế Võ, Bắc Ninh",
  cover: "/img/cover-hero.webp", // cover-photo.jpg đã cắt viền trắng hai bên
  fbReviews: "https://www.facebook.com/nhenbeauty.bn/reviews",
  /** ID video TikTok (số trong link .../video/<id>). Để trống: hiển thị reel ảnh hậu trường. */
  tiktokVideos: [] as string[],
};

/** Ảnh: số = /public/img/{số}.webp (từ /public/photos); chuỗi = đường dẫn đầy đủ. */
export type Pic = number | string;
export const img = (p: Pic) => (typeof p === "string" ? p : `/img/${p}.webp`);
/** Ảnh ngang 3:2 — hiển thị contain trong khung dọc để không cắt mặt. */
export const widePhotos = new Set<Pic>([13, 75, 79, 80, 99]);
/**
 * Bộ ảnh concept đã tối ưu ở /public/img/c/{bộ}/{1..n}.webp (từ /public/img/{nhóm}/{số bộ}/).
 * order: thứ tự hiển thị, ảnh đầu là ảnh bìa.
 */
const set = (key: string, order: number[]) => order.map((i) => `/img/c/${key}/${i}.webp`);

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const groups = [
  { id: "sinhnhat", title: "Sinh nhật" },
  { id: "beauty", title: "Beauty / Nàng thơ" },
  { id: "mua", title: "Theo mùa" },
  { id: "aodai", title: "Áo dài" },
  { id: "bau", title: "Ảnh bầu" },
  { id: "catinh", title: "Cá tính" },
  { id: "couple", title: "Couple" },
] as const;

export type GroupId = (typeof groups)[number]["id"];
export type Concept = {
  title: string;
  group: GroupId;
  tags?: string[];
  blurb: string;
  photos: Pic[]; // ảnh đầu tiên là ảnh bìa (luôn là ảnh dọc)
};

export const seasonTags = ["Noel", "Tết", "Trung Thu", "Cúc họa mi"];

export const concepts: Concept[] = [
  { title: "Nàng thơ hoa trắng", group: "beauty", blurb: "Váy trắng, hoa baby và ánh sáng cửa sổ dịu nhẹ.", photos: [6, 7, 2, 3, 4, 5, 1] },
  { title: "Noel đỏ", group: "mua", tags: ["Noel"], blurb: "Cây thông, quà và sắc đỏ ấm áp mùa lễ hội.", photos: range(62, 71) },
  { title: "Sinh nhật bánh kem", group: "sinhnhat", blurb: "Áo len be, bánh kem nhỏ và nụ cười rạng rỡ.", photos: range(44, 55) },
  { title: "Couple gấu bông", group: "couple", blurb: "Cặp đôi giữa biển gấu bông ngọt ngào.", photos: [98, ...range(100, 107), 99] },
  { title: "Hoa hồng & denim", group: "beauty", blurb: "Sơ mi trắng, jeans và hoa hồng phớt.", photos: [8, 9, 10, 11, 12, 14, 13] },
  { title: "Noel hồng kẹo ngọt", group: "mua", tags: ["Noel"], blurb: "Sofa hồng, ông già Noel và hộp quà pastel.", photos: range(108, 121) },
  { title: "Thiên thần xanh", group: "catinh", blurb: "Nền xanh đêm sao, ren trắng và chú thỏ bông.", photos: range(29, 38) },
  { title: "Couple đen trắng", group: "couple", blurb: "Tối giản, thanh lịch với tông đen – trắng.", photos: range(88, 97) },
  { title: "Pastel hoa hồng", group: "beauty", blurb: "Đầm hồng nhạt và những cành hoa tươi.", photos: range(82, 87) },
  { title: "Noel cây tuyết", group: "mua", tags: ["Noel"], blurb: "Nền hồng đậm, cây thông tuyết và người tuyết.", photos: [72, 73, 74, 76, 77, 78, 81, 75, 79, 80] },
  { title: "Sinh nhật sao & bóng", group: "sinhnhat", blurb: "Váy trắng bồng bềnh giữa rèm sao và bóng bay.", photos: range(39, 43) },
  { title: "Táo đỏ", group: "catinh", blurb: "Bóng bay đỏ, khăn len và những quả táo.", photos: range(22, 28) },
  { title: "Beauty tối giản", group: "beauty", blurb: "Sơ mi trắng, nền trung tính, thần thái đẹp.", photos: range(15, 21) },
  { title: "Couple quân phục", group: "couple", blurb: "Quân phục chỉn chu bên váy cưới trắng tinh.", photos: range(56, 61) },
  { title: "Bánh nến sương sớm", group: "sinhnhat", blurb: "Voan mỏng, áo len trắng và ngọn nến nhỏ.", photos: range(122, 128) },
  // Áo dài
  { title: "Áo dài hồng mẫu đơn", group: "aodai", blurb: "Áo dài gấm hồng, hoa mẫu đơn và nền trầm ấm.", photos: set("ao-dai-2", [5, 3, 1, 2, 4, 6, 7]) },
  { title: "Sen trắng lục bảo", group: "aodai", blurb: "Yếm lụa xanh, sen trắng và đôn gỗ cổ điển.", photos: set("ao-dai-1", [1, 6, 2, 3, 4, 5, 7]) },
  // Ảnh bầu
  { title: "Bầu váy hồng hoa ly", group: "bau", blurb: "Voan hồng, hoa ly và khoảnh khắc chờ con của hai vợ chồng.", photos: set("anh-bau-2", [1, 5, 2, 3, 4, 6, 7]) },
  { title: "Bầu trái tim hồng", group: "bau", blurb: "Bóng trái tim, gấu bông và chăn lông hồng ngọt ngào.", photos: set("anh-bau-3", [4, 1, 2, 3, 5, 6, 7]) },
  { title: "Bầu năng động", group: "bau", blurb: "Áo phông, jeans — trẻ trung, tự nhiên cùng ông xã.", photos: set("anh-bau-1", [2, 1, 3, 4]) },
  // Theo mùa — Tết
  { title: "Tết đôi áo dài đỏ", group: "mua", tags: ["Tết"], blurb: "Áo dài gấm đỏ – xanh, nền đỏ may mắn cho cặp đôi.", photos: set("tet-3", [4, 1, 2, 3, 5, 6, 7]) },
  { title: "Cung đình Nhật Bình", group: "mua", tags: ["Tết"], blurb: "Nhật Bình xanh, khăn vấn và mái đình cổ kính.", photos: set("tet-4", [2, 1, 3, 4, 5, 6]) },
  { title: "Tết sen hồng", group: "mua", tags: ["Tết"], blurb: "Yếm hồng, quạt lụa và bức tranh sen cổ điển.", photos: set("tet-1", [3, 1, 2, 4, 5]) },
  { title: "Sen hồng nền tối", group: "mua", tags: ["Tết"], blurb: "Lụa hồng, sen nở và ánh sáng điện ảnh.", photos: set("tet-2", [4, 3, 1, 2, 5, 6, 7]) },
  // Theo mùa — Trung Thu
  { title: "Trung Thu lân đỏ", group: "mua", tags: ["Trung Thu"], blurb: "Đầu lân, đèn ông sao và sắc đỏ rộn ràng đêm rằm.", photos: set("trung-thu-1", [2, 1, 3, 4, 5, 6, 7]) },
  // Theo mùa — Cúc họa mi
  { title: "Cúc họa mi tinh khôi", group: "mua", tags: ["Cúc họa mi"], blurb: "Váy trắng giữa khóm hoa — nhẹ nhàng như tháng Mười.", photos: set("cuc-hoa-mi-2", [4, 2, 1, 3, 5, 6, 7]) },
  { title: "Vườn hoa trong sương", group: "mua", tags: ["Cúc họa mi"], blurb: "Voan mỏng, hoa tím và lớp sương mờ mơ màng.", photos: set("cuc-hoa-mi-1", [2, 1, 3, 4, 5]) },
];

export const coverOf = (c: Concept) => c.photos[0];

/**
 * Đánh giá của khách. CHỈ dán nguyên văn đánh giá thật (vd. từ trang Facebook) khi khách đồng ý.
 * Để trống: khu Feedback hiển thị số liệu thật + nút dẫn tới trang đánh giá Facebook.
 */
export const reviews: { name: string; text: string; concept?: string }[] = [];