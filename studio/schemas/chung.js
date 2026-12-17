import { defineField } from "sanity";

// Đổi "Nhà xưởng ABC" thành "nha-xuong-abc"
const taoDuongDan = (chu) =>
  chu
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);

export const duongDan = (tuTruong) =>
  defineField({
    name: "slug",
    title: "Đường dẫn (bấm Generate để tự tạo)",
    type: "slug",
    options: { source: tuTruong, slugify: taoDuongDan },
    validation: (r) => r.required(),
  });

export const boAnh = defineField({
  name: "anh",
  title: "Ảnh (kéo thả nhiều ảnh cùng lúc, ảnh đầu tiên là ảnh bìa)",
  type: "array",
  of: [{ type: "image" }],
  options: { layout: "grid" },
});
