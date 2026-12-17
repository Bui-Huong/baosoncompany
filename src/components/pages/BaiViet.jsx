import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AnhBia from "./AnhBia";
import { dinhDangNgay } from "../data/baiViet";
import { useBaiViet } from "../data/sanity";

const BaiViet = () => {
  const { slug } = useParams();
  const tai = useBaiViet();
  const baiViet = tai || [];
  const bai = baiViet.find((b) => b.slug === slug);
  const [dangXem, setDangXem] = useState(null); // ảnh đang phóng to

  const album = bai ? [bai.anhBia, ...bai.anh].filter(Boolean) : [];
  const chuyen = (buoc) => setDangXem((i) => (i + buoc + album.length) % album.length);

  useEffect(() => {
    window.scrollTo(0, 0);
    setDangXem(null);
    document.title = bai ? `${bai.title} | Kết cấu Bảo Sơn` : "Tin tức | Kết cấu Bảo Sơn";
  }, [slug, bai?.title]);

  // Phím Esc và mũi tên khi đang phóng to ảnh
  useEffect(() => {
    if (dangXem === null) return;
    const bamPhim = (e) => {
      if (e.key === "Escape") setDangXem(null);
      if (e.key === "ArrowLeft") chuyen(-1);
      if (e.key === "ArrowRight") chuyen(1);
    };
    window.addEventListener("keydown", bamPhim);
    return () => window.removeEventListener("keydown", bamPhim);
  }, [dangXem]);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-24 sm:pt-36 text-gray-900">
        {!bai ? (
          <p>
            {tai ? "Không tìm thấy bài viết." : "Đang tải..."} <Link to="/tintuc" className="text-KCTBS-blue underline">Về trang tin tức</Link>
          </p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <p className="mb-3 flex flex-wrap justify-between gap-2 text-sm text-gray-500">
                <span>
                  <Link to="/tintuc" className="text-KCTBS-blue">Tin tức</Link> › {bai.chuyenMuc}
                </span>
                <span>{dinhDangNgay(bai.date)}</span>
              </p>
              <h1 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">{bai.title}</h1>
              <p className="mt-4 text-lg font-medium text-gray-700">{bai.moTa}</p>

              {bai.noiDung.map((doan, i) => (
                <p key={i} className="mt-4 text-lg leading-relaxed">{doan}</p>
              ))}

              {bai.video && <video src={bai.video} controls playsInline className="mt-6 w-full" />}

              {album.map((anh, i) => (
                <figure key={anh} className="mt-6">
                  <img
                    src={anh}
                    alt={`${bai.title} - ảnh ${i + 1}`}
                    loading="lazy"
                    onClick={() => setDangXem(i)}
                    className="max-h-[80vh] w-full cursor-zoom-in bg-gray-100 object-contain"
                  />
                </figure>
              ))}
            </article>

            <aside>
              <h2 className="mb-2 border-b-2 border-KCTBS-blue pb-2 font-bold uppercase">Tin khác</h2>
              <div className="divide-y divide-gray-200">
                {baiViet.filter((b) => b.slug !== slug).slice(0, 5).map((b) => (
                  <Link key={b.slug} to={`/tintuc/${b.slug}`} className="group flex gap-3 py-3">
                    <AnhBia bai={b} className="h-20 w-28 shrink-0" />
                    <h3 className="font-serif font-bold leading-snug group-hover:text-KCTBS-blue">{b.title}</h3>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        )}
      </main>

      {dangXem !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" onClick={() => setDangXem(null)}>
          <img src={album[dangXem]} alt="" className="max-h-[85vh] max-w-[92vw]" onClick={(e) => e.stopPropagation()} />
          <button type="button" aria-label="Đóng" className="absolute right-4 top-3 text-3xl text-white">✕</button>
          {album.length > 1 && (
            <>
              <button type="button" aria-label="Ảnh trước" className="absolute left-2 p-3 text-5xl text-white"
                onClick={(e) => { e.stopPropagation(); chuyen(-1); }}>‹</button>
              <button type="button" aria-label="Ảnh sau" className="absolute right-2 p-3 text-5xl text-white"
                onClick={(e) => { e.stopPropagation(); chuyen(1); }}>›</button>
              <span className="absolute bottom-4 text-white">{dangXem + 1} / {album.length}</span>
            </>
          )}
        </div>
      )}
      <Footer />
    </>
  );
};

export default BaiViet;
