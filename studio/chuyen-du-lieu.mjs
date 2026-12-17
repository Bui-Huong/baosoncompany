import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { getCliClient } from "sanity/cli";

const thu = process.argv.includes("--thu");
const goc = path.resolve(process.cwd(), "..");
const client = thu ? null : getCliClient({ apiVersion: "2025-02-19" });

const vite = await createServer({
  root: goc, configFile: false, logLevel: "error", appType: "custom",
  server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true },
});

const tep = (url) => path.join(goc, decodeURIComponent(url.split("?")[0]));
const daTai = new Map();
const taiLen = async (loai, url) => {
  const f = tep(url);
  if (!fs.existsSync(f)) throw new Error("Không thấy file " + f);
  if (thu) return f;
    console.log("     đang tải:", path.basename(f), (fs.statSync(f).size / 1e6).toFixed(1), "MB");
  if (!daTai.has(f)) {
    const kq = await client.assets.upload(loai, fs.createReadStream(f), { filename: path.basename(f) });
    daTai.set(f, kq._id);
  }
  return daTai.get(f);
};
const tham = (id) => ({ _type: "reference", _ref: id });
const cacAnh = async (ds) => {
  const kq = [];
  for (const [i, url] of ds.entries()) {
    kq.push({ _type: "image", _key: "a" + i, asset: tham(await taiLen("image", url)) });
  }
  return kq;
};
const chuaCo = async (id) => thu || !(await client.getDocument(id));
const luu = async (doc) => {
  if (!thu) await client.createIfNotExists(doc);
  console.log("  ✓", doc.ten || doc.title, `(${doc.anh.length} ảnh)`);
};

try {
  const { duAn } = await vite.ssrLoadModule("/src/components/data/duAn.js");
  const { baiViet } = await vite.ssrLoadModule("/src/components/data/baiViet.js");
  const noiBat = ["nha-may-gia-binh", "xuong-quang-tuan", "kcn-nguyen-khe"];

  console.log(`Dự án: ${duAn.length}`);
  for (const d of duAn) {
    const _id = "duAn-" + d.slug;
    if (!(await chuaCo(_id))) continue;
    const { slug, anh, kichThuoc, ...conLai } = d;
    await luu({
      ...conLai, _id, _type: "duAn",
      slug: { _type: "slug", current: slug },
      noiBat: noiBat.includes(slug),
      kichThuoc: kichThuoc?.map(([ten, giaTri], i) => ({ _type: "thongSo", _key: "k" + i, ten, giaTri })),
      anh: await cacAnh(anh),
    });
  }

  console.log(`Tin tức: ${baiViet.length}`);
  for (const b of baiViet) {
    const _id = "baiViet-" + b.slug;
    if (!(await chuaCo(_id))) continue;
    const { slug, anh, anhBia, video, noiDung, ...conLai } = b;
    await luu({
      ...conLai, _id, _type: "baiViet",
      slug: { _type: "slug", current: slug },
      noiDung: noiDung.join("\n\n"),
      anh: await cacAnh([anhBia, ...anh].filter(Boolean)),
      video: video ? { _type: "file", asset: tham(await taiLen("file", video)) } : undefined,
    });
  }
  console.log(thu ? "Chạy thử xong, chưa tải gì lên." : "Xong!");
} finally {
  await vite.close();
}
