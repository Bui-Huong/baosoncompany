import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AnhBia from "./AnhBia";
import { dinhDangNgay } from "../data/baiViet";
import { useBaiViet } from "../data/sanity";

const chuyenMuc = ["Tất cả", "Công ty", "Dự án", "Đời sống"];

const TinTuc = () => {
  const [muc, setMuc] = useState("Tất cả");
  const tai = useBaiViet();
  const baiViet = tai || [];

  useEffect(() => {
    document.title = "Tin tức | Kết cấu Bảo Sơn";
    window.scrollTo(0, 0);
  }, []);

  const danhSach = muc === "Tất cả" ? baiViet : baiViet.filter((b) => b.chuyenMuc === muc);
  const [tinChinh, ...conLai] = danhSach;
  const tinPhu = conLai.slice(0, 3);
  const tinKhac = conLai.slice(3);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:pt-36 text-gray-900">
        {/* Thanh chuyên mục */}
        <div className="mb-6 flex flex-wrap items-end gap-x-6 gap-y-2 border-b border-gray-300 pb-3">
          <h1 className="mr-4 font-serif text-3xl font-bold text-KCTBS-blue">Tin tức Bảo Sơn</h1>
          {chuyenMuc.map((ten) => (
            <button
              key={ten}
              type="button"
              onClick={() => setMuc(ten)}
              className={muc === ten ? "font-bold text-KCTBS-blue" : "text-gray-600 hover:text-KCTBS-blue"}
            >
              {ten}
            </button>
          ))}
        </div>

        {!tai && <p>Đang tải tin...</p>}

        {/* Tin nổi bật + 3 tin bên phải */}
        {tinChinh && (
          <div className="grid gap-6 border-b border-gray-200 pb-8 lg:grid-cols-3">
            <Link to={`/tintuc/${tinChinh.slug}`} className="group lg:col-span-2">
              <AnhBia bai={tinChinh} className="aspect-[16/10]" />
              <h2 className="mt-3 font-serif text-2xl font-bold group-hover:text-KCTBS-blue sm:text-3xl">
                {tinChinh.title}
              </h2>
              <p className="mt-2 text-gray-600">{tinChinh.moTa}</p>
            </Link>
            <div className="divide-y divide-gray-200">
              {tinPhu.map((bai) => (
                <Link key={bai.slug} to={`/tintuc/${bai.slug}`} className="group flex gap-3 py-4 first:pt-0">
                  <AnhBia bai={bai} className="h-24 w-32 shrink-0" />
                  <h3 className="font-serif text-lg font-bold leading-snug group-hover:text-KCTBS-blue">
                    {bai.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Các tin còn lại */}
        <div className="max-w-3xl divide-y divide-gray-200">
          {tinKhac.map((bai) => (
            <Link key={bai.slug} to={`/tintuc/${bai.slug}`} className="group flex gap-4 py-5">
              <AnhBia bai={bai} className="h-24 w-36 shrink-0 sm:h-36 sm:w-56" />
              <div>
                <h3 className="font-serif text-lg font-bold leading-snug group-hover:text-KCTBS-blue sm:text-xl">
                  {bai.title}
                </h3>
                <p className="mt-1 hidden text-gray-600 sm:block">{bai.moTa}</p>
                <p className="mt-2 text-xs text-gray-400">
                  {bai.chuyenMuc} · {dinhDangNgay(bai.date)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default TinTuc;
