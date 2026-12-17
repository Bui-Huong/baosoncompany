import { defineField, defineType } from "sanity";
import { boAnh, duongDan } from "./chung.js";

export default defineType({
  name: "duAn",
  title: "Dự án",
  type: "document",
  fields: [
    defineField({ name: "ten", title: "Tên dự án", type: "string", validation: (r) => r.required() }),
    duongDan("ten"),
    defineField({ name: "ngay", title: "Ngày", type: "date", validation: (r) => r.required() }),
    defineField({ name: "noi", title: "Địa điểm ngắn (ví dụ: KCN Yên Phong, Bắc Ninh)", type: "string" }),
    defineField({
      name: "mien", title: "Miền", type: "string", initialValue: "Miền Bắc",
      options: { list: ["Miền Bắc", "Miền Trung", "Miền Nam"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "loai", title: "Loại công trình", type: "string", initialValue: "Nhà xưởng",
      options: { list: ["Nhà xưởng", "Kho bãi", "Nhà ở", "Khác"] },
      validation: (r) => r.required(),
    }),
    { ...boAnh, validation: (r) => r.required().min(1) },
    defineField({ name: "noiBat", title: "Hiện ở ảnh đầu trang Dự án", type: "boolean", initialValue: false }),
    defineField({ name: "moTa", title: "Mô tả", type: "text", rows: 3 }),
    defineField({ name: "thep", title: "Mác thép (ví dụ: Q345, SS400)", type: "string" }),
    defineField({ name: "diaDiem", title: "Địa chỉ lắp dựng đầy đủ", type: "string" }),
    defineField({ name: "giaTri", title: "Giá trị hợp đồng (sẽ công khai, để trống nếu không muốn)", type: "string" }),
    defineField({
      name: "kichThuoc", title: "Kích thước", type: "array",
      of: [{
        type: "object", name: "thongSo",
        fields: [
          { name: "ten", title: "Tên (ví dụ: Khẩu độ)", type: "string" },
          { name: "giaTri", title: "Số đo (ví dụ: 21 m)", type: "string" },
        ],
        preview: { select: { title: "ten", subtitle: "giaTri" } },
      }],
    }),
    defineField({ name: "kyThuat", title: "Kỹ thuật thi công (mỗi dòng một ý)", type: "array", of: [{ type: "string" }] }),
  ],
  orderings: [{ title: "Mới nhất", name: "moiNhat", by: [{ field: "ngay", direction: "desc" }] }],
  preview: { select: { title: "ten", subtitle: "noi", media: "anh.0" } },
});
