/*
  Lấy dự án và tin tức từ trang quản lý (Sanity).
  Khi Sanity chưa có dữ liệu hoặc không kết nối được thì dùng dữ liệu cũ trong duAn.js, baiViet.js.
*/
import { useEffect, useState } from "react";
import { duAn as duAnCu } from "./duAn";
import { baiViet as baiVietCu } from "./baiViet";

const API = "https://1wp9ndt1.apicdn.sanity.io/v2025-02-19/data/query/production";

// Sanity tự thu nhỏ ảnh cho web tải nhanh
const anh = `"anh": anh[defined(asset)].asset->url`;
const thuNho = (url) => `${url}?w=1600&fit=max&auto=format&q=75`;

const daTai = {};
const hoi = (query) => {
  daTai[query] ||= fetch(`${API}?query=${encodeURIComponent(query)}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => j.result)
    .catch((loi) => {
      delete daTai[query];
      console.warn("Không lấy được dữ liệu từ Sanity:", loi);
      return [];
    });
  return daTai[query];
};

// Trả về null khi đang tải
const useDuLieu = (query, duLieuCu, chuyenDoi) => {
  const [ds, setDs] = useState(null);
  useEffect(() => {
    let conDung = true;
    hoi(query).then((kq) => {
      if (conDung) setDs(kq.length ? kq.map(chuyenDoi) : duLieuCu);
    });
    return () => { conDung = false; };
  }, []);
  return ds;
};

const truyVanDuAn = `*[_type == "duAn" && defined(slug.current)] | order(ngay desc) {
  ..., "slug": slug.current, ${anh}
}`;
const truyVanBaiViet = `*[_type == "baiViet" && defined(slug.current)] | order(date desc) {
  ..., "slug": slug.current, "video": video.asset->url, ${anh}
}`;

const noiBatCu = ["nha-may-gia-binh", "xuong-quang-tuan", "kcn-nguyen-khe"];
const duAnDuPhong = duAnCu.map((d) => ({ ...d, noiBat: noiBatCu.includes(d.slug) }));

export const useDuAn = () =>
  useDuLieu(truyVanDuAn, duAnDuPhong, (d) => ({
    ...d,
    anh: (d.anh || []).map(thuNho),
    kyThuat: d.kyThuat || [],
    kichThuoc: d.kichThuoc?.map((k) => [k.ten, k.giaTri]),
    noi: d.noi || "",
  }));

export const useBaiViet = () =>
  useDuLieu(truyVanBaiViet, baiVietCu, (b) => {
    const [anhBia, ...conLai] = (b.anh || []).map(thuNho);
    return {
      ...b,
      anhBia,
      anh: conLai,
      noiDung: (b.noiDung || "").split(/\n\s*\n/).filter(Boolean),
    };
  });
