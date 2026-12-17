import { defineField, defineType } from "sanity";
import { boAnh, duongDan } from "./chung.js";

export default defineType({
  name: "baiViet",
  title: "Bài viết",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Tiêu đề", type: "string", validation: (r) => r.required() }),
    duongDan("title"),
    defineField({
      name: "chuyenMuc", title: "Chuyên mục", type: "string", initialValue: "Công ty",
      options: { list: ["Công ty", "Dự án", "Đời sống"], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "date", title: "Ngày đăng", type: "date", validation: (r) => r.required() }),
    defineField({ name: "moTa", title: "Mô tả ngắn", type: "text", rows: 3 }),
    defineField({ name: "noiDung", title: "Nội dung (để một dòng trống giữa hai đoạn)", type: "text", rows: 15 }),
    boAnh,
    defineField({ name: "video", title: "Video (nếu có)", type: "file", options: { accept: "video/*" } }),
  ],
  validation: (r) =>
    r.custom((d) => (d?.anh?.length || d?.video ? true : "Cần ít nhất 1 ảnh hoặc 1 video")),
  orderings: [{ title: "Mới nhất", name: "moiNhat", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "anh.0" } },
});
