
import blog1 from "../images/blogs/bacsong.jpg";
import blog2 from "../images/blogs/chuchau.jpg";
import blog3 from "../images/blogs/trungquoc01.jpg";
import blog4 from "../images/blogs/nhatrang01.jpg";
import blog5 from "../images/blogs/vanphong.jpg";
import blog6 from "../images/blogs/bangiaodat.jpg";
import blog7 from "../images/blogs/SamSon01.jpg";
import samSon2 from "../images/blogs/SamSon02.jpg";
import videoKhoiCong from "../images/Bảo Sơn Thái Nguyên/7052246591880.mp4";
import choThue from "../images/Bảo Sơn Thái Nguyên/z7052318191209_82ec3f54e7a59550b3376efe04fb26d6.jpg";

// Tự động lấy toàn bộ ảnh trong các thư mục
const anhTinTuc = import.meta.glob("../images/tin-tuc/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  import: "default",
});
const anhTatNien = Object.values(
  import.meta.glob("../images/Tat nien/*.jpg", { eager: true, import: "default" })
);
const anhKhanhThanh = Object.values(
  import.meta.glob("../images/tin-tuc/*.jpg", { eager: true, import: "default" })
);

const anhTrongThuMuc = (slug) =>
  Object.keys(anhTinTuc)
    .filter((duongDan) => duongDan.includes(`/tin-tuc/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((duongDan) => anhTinTuc[duongDan]);

const danhSach = [
  {
    slug: "nghi-huu-cua-nhan-vien",
    title: "Nghỉ hưu của nhân viên",
    chuyenMuc: "Đời sống",
    date: "2024-09-01",
    anhBia: blog1,
    moTa: "Cảm ơn bác Sóng đã đóng góp một phần không nhỏ trong quá trình phát triển của công ty.",
  },
  {
    slug: "dieu-chuyen-cong-tac",
    title: "Điều chuyển công tác",
    chuyenMuc: "Công ty",
    date: "2023-02-08",
    anhBia: blog2,
    moTa: "Chúc đồng chí Châu có thật nhiều thành công và sức khỏe trong công việc.",
  },
  {
    slug: "sang-trung-quoc-lam-viec",
    title: "Sang Trung Quốc làm việc",
    chuyenMuc: "Công ty",
    date: "2023-06-17",
    anhBia: blog3,
    moTa: "Sang Trung Quốc làm việc.",
  },
  {
    slug: "ky-nghi-nha-trang",
    title: "Kì nghỉ Nha Trang",
    chuyenMuc: "Đời sống",
    date: "2024-06-03",
    anhBia: blog4,
    moTa: "Kỷ niệm 25 năm cô cháu cùng làm việc. Phấn đấu 2 cô cháu làm việc cùng nhau 10 năm nữa thì về hưu.",
  },
  {
    slug: "chuyen-van-phong-moi",
    title: "Chuyển văn phòng mới Bảo Sơn",
    chuyenMuc: "Công ty",
    date: "2025-03-29",
    anhBia: blog5,
    moTa: "Thành công khi chúng ta càng ngày càng phát triển, đi cùng với đó sẽ là cơ sở vật chất khang trang hơn rất nhiều.",
  },
  {
    slug: "ky-hop-dong-thue-dat",
    title: "Ký hợp đồng thuê đất",
    chuyenMuc: "Dự án",
    date: "2025-04-29",
    anhBia: blog6,
    moTa: "Đánh dấu một bước tiến mới, hy vọng thế hệ tiếp nối sẽ tiếp bước, nỗ lực và đưa công ty lên một tầm cao mới.",
  },
  {
    slug: "du-lich-sam-son-2025",
    title: "Chuyến du lịch 2025",
    chuyenMuc: "Đời sống",
    date: "2025-04-29",
    anhBia: blog7,
    moTa: "Du lịch Sầm Sơn cho cán bộ công nhân viên.",
    anh: [samSon2],
  },
  {
    slug: "khoi-cong-nha-may-thai-nguyen",
    title: "Khởi công xây dựng nhà máy Thái Nguyên",
    chuyenMuc: "Dự án",
    date: "2025-08-21",
    video: videoKhoiCong,
    moTa: "Nhà máy Bảo Sơn Thái Nguyên không chỉ là bước tiến vượt bậc trong sự phát triển của Bảo Sơn mà còn là bước đệm tâm huyết của thế hệ đi trước để lại cho thế hệ sau.",
  },
  {
    slug: "cho-thue-nha-may-thai-nguyen",
    title: "Cho thuê nhà máy tại Thái Nguyên",
    chuyenMuc: "Dự án",
    date: "2025-07-01",
    anhBia: choThue,
    moTa: "Công ty chúng tôi đang có nhà xưởng rộng 32m dài 96m cao 9m tại Phú Bình Thái Nguyên cho thuê.",
    noiDung: ["Khách hàng có nhu cầu alo nhé: 0902250689."],
  },
  {
    slug: "tat-nien-2026",
    title: "Tất niên công ty Bảo Sơn 2026",
    chuyenMuc: "Đời sống",
    date: "2025-12-31",
    anhBia: anhTatNien[0],
    moTa: "Công ty tổ chức tất niên cho cán bộ công nhân viên nhà máy hoàn thành 2025 bắt đầu 2026",
    anh: anhTatNien.slice(2),
  },
  {
    slug: "khanh-thanh-nha-may-thai-nguyen",
    title: "Khánh thành nhà máy Thái Nguyên",
    chuyenMuc: "Công ty",
    date: "2026-11-27",
    anhBia: anhKhanhThanh[0],
    moTa: "Khánh thành nhà máy Thái Nguyên.",
    anh: anhKhanhThanh.slice(1),
  },
];

// Ghép ảnh trong thư mục vào bài và sắp xếp mới → cũ
export const baiViet = danhSach
  .map((bai) => ({
    ...bai,
    noiDung: bai.noiDung || [],
    anh: [...(bai.anh || []), ...anhTrongThuMuc(bai.slug)],
  }))
  .sort((a, b) => new Date(b.date) - new Date(a.date));

export const dinhDangNgay = (date) =>
  new Date(date).toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
