import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { viVNLocale } from "@sanity/locale-vi-vn";
import duAn from "./schemas/duAn.js";
import baiViet from "./schemas/baiViet.js";

export default defineConfig({
  name: "default",
  title: "Quản lý web Bảo Sơn",
  projectId: "1wp9ndt1",
  dataset: "production",
  plugins: [
    structureTool({
      title: "Nội dung",
      structure: (S) =>
        S.list()
          .title("Nội dung")
          .items([
            S.documentTypeListItem("duAn").title("Dự án"),
            S.documentTypeListItem("baiViet").title("Tin tức"),
          ]),
    }),
    viVNLocale(),
  ],
  schema: { types: [duAn, baiViet] },
});
