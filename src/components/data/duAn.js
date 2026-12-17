/*
  DANH SÁCH DỰ ÁN - thêm / sửa dự án chỉ cần làm ở file này.

  THÊM DỰ ÁN MỚI:
  1. Tạo thư mục src/components/images/du-an/<slug>/ rồi chép ảnh vào (01.jpg là ảnh bìa)
  2. Chép khối mẫu này vào danhSach bên dưới và sửa lại:
     {
       slug: "xuong-abc",            // không dấu, không trùng, đúng tên thư mục ảnh
       ten: "Nhà xưởng ABC",
       ngay: "2026-03-15",           // năm-tháng-ngày
       noi: "KCN ..., Bắc Ninh",
       mien: "Miền Bắc",             // hoặc "Miền Trung", "Miền Nam"
       loai: "Nhà xưởng",            // hoặc "Kho bãi", "Nhà ở"...
     },
  Chỉ 6 dòng đó là bắt buộc; moTa, thep, giaTri, diaDiem, kichThuoc, kyThuat có thì ghi.
  Nút lọc miền, loại, năm tự sinh ra từ các giá trị này.

    biaSo : ảnh bìa là ảnh thứ mấy trong thư mục (đếm từ 0, xếp theo tên file)
    boAnh : những ảnh không muốn hiện (ghi một đoạn trong tên file)
*/
const layAnh = (tatCa, biaSo = 0, boAnh = []) => {
  const ds = Object.keys(tatCa)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .filter((ten) => !boAnh.some((x) => ten.includes(x)))
    .map((ten) => tatCa[ten]);
  const bia = ds[biaSo] || ds[0];
  return [bia, ...ds.filter((a) => a !== bia)];
};

const giaBinh = import.meta.glob("../images/Gia Bình/*.jpg", { eager: true, import: "default" });
const mizen = import.meta.glob("../images/Mizen/*.jpg", { eager: true, import: "default" });
const lienHa = import.meta.glob("../images/Mừng Liên Hà/*.jpg", { eager: true, import: "default" });
const thachThat = import.meta.glob("../images/Thạch Thất/*.jpg", { eager: true, import: "default" });
const phuongTrang = import.meta.glob("../images/Phuong Trang/*.jpg", { eager: true, import: "default" });
const quangTuan = import.meta.glob("../images/Quang Tuan/*.jpg", { eager: true, import: "default" });

const chung = [
  "Kết cấu chính được hàn bằng phương pháp tự động",
  "Làm sạch bằng phun hạt kim loại",
];
const son = "Sơn 1 lớp chống rỉ và 2 lớp màu ghi sáng (hệ Alkyd), phun áp lực cao";

const danhSach = [
  {
    slug: "nha-may-gia-binh",
    mien: "Miền Bắc",
    loai: "Nhà xưởng",
    ten: "Nhà máy Gia Bình",
    ngay: "2024-09-01",
    noi: "KCN Gia Bình, Bắc Ninh",
    moTa: "Nhà máy sản xuất kết cấu thép tại khu công nghiệp Gia Bình.",
    thep: "Q345",
    giaTri: "8.536.000.000 đ",
    diaDiem: "Lô CN-05.3, KCN Gia Bình, xã Đại Bái, tỉnh Bắc Ninh",
    kyThuat: [...chung, son],
    // Ảnh bìa: dãy nhà xưởng đã hoàn thiện
    anh: layAnh(giaBinh, 21, ["z7392535565647"]),
  },
  {
    slug: "kcn-nguyen-khe",
    mien: "Miền Bắc",
    loai: "Nhà xưởng",
    ten: "Khu công nghiệp Nguyên Khê",
    ngay: "2025-01-12",
    noi: "Miền Bắc",
    moTa: "Dự án xây dựng hạ tầng KCN Mizen.",
    thep: "SS400",
    giaTri: "3 hợp đồng: 1.490.000.000 đ, 195.000.000 đ và 415.187.000 đ",
    kyThuat: chung,
    anh: layAnh(mizen, 1),
  },
  {
    slug: "xuong-lien-ha",
    mien: "Miền Bắc",
    loai: "Nhà xưởng",
    ten: "Xưởng Liên Hà",
    ngay: "2025-03-21",
    noi: "Liên Hà",
    moTa: "Nhà xưởng sản xuất và kho bãi tại Liên Hà.",
    thep: "SS400",
    giaTri: "766.000.000 đ",
    kyThuat: chung,
    anh: layAnh(lienHa),
  },
  {
    slug: "nha-o-thach-that",
    mien: "Miền Bắc",
    loai: "Nhà ở",
    ten: "Nhà ở Thạch Thất",
    ngay: "2025-05-21",
    noi: "Thạch Thất, Hà Nội",
    moTa: "Nhà ở kết cấu thép tại Thạch Thất.",
    thep: "SS400",
    kyThuat: chung,
    anh: layAnh(thachThat, 3, ["z7052199963070"]),
  },
  {
    slug: "xuong-quang-tuan",
    mien: "Miền Bắc",
    loai: "Nhà xưởng",
    ten: "Nhà xưởng Quang Tuấn",
    ngay: "2025-07-23",
    noi: "KCN Sơn Cẩm 1, Thái Nguyên",
    moTa: "Sản xuất, vận chuyển và lắp dựng kết cấu thép nhà xưởng.",
    thep: "SS400",
    giaTri: "2.301.000.000 đ",
    diaDiem: "Lô CN-6.1, KCN Sơn Cầm 1, phường Quan Triều, tỉnh Thái Nguyên",
    kyThuat: [...chung, son],
    anh: layAnh(quangTuan, 6),
  },
  {
    slug: "xuong-phuong-trang",
    mien: "Miền Bắc",
    loai: "Nhà xưởng",
    ten: "Nhà xưởng Phương Trang",
    ngay: "2025-12-01",
    noi: "KCN Phạm Ngũ Lão",
    moTa: "Sản xuất, vận chuyển và lắp dựng kết cấu thép nhà xưởng K21.",
    thep: "Q345",
    giaTri: "786.000.000 đ",
    kichThuoc: [["Khẩu độ", "21 m"], ["Chiều dài", "82,5 m"], ["Chiều cao", "6,8 m"], ["Bước cột", "7,5 m"]],
    kyThuat: [...chung, son],
    anh: layAnh(phuongTrang, 1),
  },
];

const anhDuAnMoi = import.meta.glob("../images/du-an/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
  eager: true,
  import: "default",
});
const tuThuMuc = (slug) =>
  Object.keys(anhDuAnMoi)
    .filter((t) => t.includes(`/du-an/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((t) => anhDuAnMoi[t]);

export const duAn = danhSach
  .map((d) => ({ ...d, kyThuat: d.kyThuat || [], anh: d.anh || tuThuMuc(d.slug) }))
  .filter((d) => d.anh.length > 0) // dự án chưa có ảnh thì chưa hiện
  .sort((a, b) => new Date(b.ngay) - new Date(a.ngay));

// Bốn công đoạn, mỗi công đoạn một ảnh thật
export const congDoan = [
  { ten: "Gia công tại xưởng", anh: layAnh(giaBinh, 4)[0] },
  { ten: "Vận chuyển", anh: layAnh(thachThat, 5)[0] },
  { ten: "Lắp dựng", anh: layAnh(giaBinh, 0)[0] },
  { ten: "Hoàn thiện", anh: layAnh(giaBinh, 23)[0] },
];
