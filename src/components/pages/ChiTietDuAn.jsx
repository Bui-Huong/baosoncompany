import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import LienHeCuoi from "./LienHeCuoi";
import { useDuAn } from "../data/sanity";
import "./duAn.css";

const ChiTietDuAn = () => {
  const { slug } = useParams();
  const tai = useDuAn();
  const d = tai?.find((x) => x.slug === slug);
  const [xem, setXem] = useState(null);
  const chuyen = (b) => setXem((i) => (i + b + d.anh.length) % d.anh.length);

  useEffect(() => {
    window.scrollTo(0, 0);
    setXem(null);
    document.title = d ? `${d.ten} | Kết cấu Bảo Sơn` : "Dự án | Kết cấu Bảo Sơn";
  }, [slug, d?.ten]);

  useEffect(() => {
    if (xem === null) return;
    const phim = (e) => {
      if (e.key === "Escape") setXem(null);
      if (e.key === "ArrowLeft") chuyen(-1);
      if (e.key === "ArrowRight") chuyen(1);
    };
    window.addEventListener("keydown", phim);
    return () => window.removeEventListener("keydown", phim);
  }, [xem]);

  if (!d) {
    return (
      <>
        <Navbar />
        <main className="da">
          <p className="da-khung" style={{ padding: 40 }}>{tai ? "Không tìm thấy dự án." : "Đang tải..."} <Link to="/duan">Xem tất cả dự án</Link></p>
        </main>
        <Footer />
      </>
    );
  }

  const thongSo = [
    ["Vị trí", d.diaDiem || d.noi],
    ...(d.kichThuoc || []),
    ["Thép kết cấu chính", d.thep && `${d.thep} hoặc tương đương`],
    ["Giá trị hợp đồng", d.giaTri],
  ].filter(([, v]) => v);

  return (
    <>
      <Navbar />
      <main className="da">
        <div className="da-bia">
          <img src={d.anh[0]} alt={d.ten} />
          <div><h1 className="da-khung">{d.ten}</h1></div>
        </div>

        <div className="da-khung da-thongtin">
          <div>
            <Link to="/duan" style={{ color: "var(--cam)", fontWeight: 700 }}>‹ Tất cả dự án</Link>
            <p className="moTa" style={{ marginTop: 16 }}>{d.moTa}</p>
            <ul>{d.kyThuat.map((k) => <li key={k}>{k}</li>)}</ul>
          </div>
          <div className="da-so">
            <dl>
              {thongSo.map(([t, v]) => (
                <div key={t}><dt>{t}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>

        <div className="da-khung da-anh">
          {d.anh.map((a, i) => (
            <button key={a} type="button" onClick={() => setXem(i)} aria-label={`Phóng to ảnh ${i + 1}`}>
              <img src={a} alt={`${d.ten} - ảnh ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>

        <LienHeCuoi />
      </main>

      {xem !== null && (
        <div className="da da-xem" style={{ paddingTop: 0 }} onClick={() => setXem(null)}>
          <img src={d.anh[xem]} alt="" onClick={(e) => e.stopPropagation()} />
          <button type="button" className="dong" aria-label="Đóng">✕</button>
          {d.anh.length > 1 && (
            <>
              <button type="button" className="truoc" aria-label="Ảnh trước" onClick={(e) => { e.stopPropagation(); chuyen(-1); }}>‹</button>
              <button type="button" className="sau" aria-label="Ảnh sau" onClick={(e) => { e.stopPropagation(); chuyen(1); }}>›</button>
              <span>{xem + 1} / {d.anh.length}</span>
            </>
          )}
        </div>
      )}
      <Footer />
    </>
  );
};

export default ChiTietDuAn;
