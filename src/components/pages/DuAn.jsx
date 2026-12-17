import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import LienHeCuoi from "./LienHeCuoi";
import { congDoan } from "../data/duAn";
import { useDuAn } from "../data/sanity";
import "./duAn.css";

// Bỏ dấu để gõ "gia binh" vẫn tìm ra "Gia Bình"
const boDau = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
const MOI_LAN = 12;

const DuAn = () => {
  const tai = useDuAn();
  const duAn = tai || [];
  const cacGiaTri = (lay) => [...new Set(duAn.map(lay).filter(Boolean))].sort();
  // Bộ lọc lưu trên đường link: bấm quay lại không mất, và gửi được cho khách
  const [thamSo, setThamSo] = useSearchParams();
  const tim = thamSo.get("tim") || "";
  const mien = thamSo.get("mien") || "";
  const loai = thamSo.get("loai") || "";
  const nam = thamSo.get("nam") || "";
  const [soHien, setSoHien] = useState(MOI_LAN);
  const loc = (ten, giaTri) => {
    const moi = new URLSearchParams(thamSo);
    giaTri ? moi.set(ten, giaTri) : moi.delete(ten);
    setThamSo(moi, { replace: true });
    setSoHien(MOI_LAN);
  };
  const ketQua = duAn.filter(
    (d) =>
      boDau(`${d.ten} ${d.noi}`).includes(boDau(tim.trim())) &&
      (!mien || d.mien === mien) &&
      (!loai || d.loai === loai) &&
      (!nam || d.ngay.startsWith(nam))
  );

  const [so, setSo] = useState(0);
  const chonSan = duAn.filter((d) => d.noiBat && d.anh.length);
  const noiBat = chonSan.length ? chonSan : duAn.filter((d) => d.anh.length).slice(0, 3);
  const hienTai = noiBat[so % (noiBat.length || 1)];

  useEffect(() => {
    document.title = "Dự án | Kết cấu Bảo Sơn";
    window.scrollTo(0, 0);
    const hen = setInterval(() => setSo((i) => i + 1), 5000);
    return () => clearInterval(hen);
  }, []);

  return (
    <>
      <Navbar />
      <main className="da">
        <header className="da-dau">
          <div className="da-khung">
            <div className="da-loi">
              <h1>Công trình thép Bảo Sơn đã dựng</h1>
              <p>Sản xuất, vận chuyển và lắp dựng kết cấu thép cho nhà xưởng, kho bãi và nhà ở.</p>
              <div className="da-nut-nhom">
                <a className="da-nut" href="#cong-trinh">Xem công trình</a>
                <a className="da-nut vien" href="tel:0962127788">Gọi 0962 127 788</a>
              </div>
            </div>
            {hienTai && (
              <Link to={`/duan/${hienTai.slug}`} className="da-mai">
                {noiBat.map((d) => (
                  <img key={d.slug} src={d.anh[0]} alt={d.ten} className={d === hienTai ? "hien" : ""} />
                ))}
                <span>{hienTai.ten}</span>
              </Link>
            )}
          </div>
        </header>

        <section className="da-ds" id="cong-trinh" style={{ scrollMarginTop: 120 }}>
          <div className="da-khung">
            <h2>Các công trình</h2>

            <div className="da-loc">
              <input type="search" value={tim} onChange={(e) => loc("tim", e.target.value)}
                placeholder="Tìm theo tên hoặc địa điểm" aria-label="Tìm dự án" />
              <select value={loai} onChange={(e) => loc("loai", e.target.value)} aria-label="Loại công trình">
                <option value="">Tất cả loại công trình</option>
                {cacGiaTri((d) => d.loai).map((v) => <option key={v}>{v}</option>)}
              </select>
              <select value={nam} onChange={(e) => loc("nam", e.target.value)} aria-label="Năm">
                <option value="">Tất cả các năm</option>
                {cacGiaTri((d) => d.ngay.slice(0, 4)).reverse().map((v) => <option key={v}>{v}</option>)}
              </select>
            </div>

            <div className="da-mien">
              {["", ...cacGiaTri((d) => d.mien)].map((v) => (
                <button key={v} type="button" aria-pressed={mien === v} onClick={() => loc("mien", v)}>
                  {v || "Toàn quốc"} ({v ? duAn.filter((d) => d.mien === v).length : duAn.length})
                </button>
              ))}
            </div>

            {!tai && <p style={{ marginTop: 32 }}>Đang tải dự án...</p>}
            {tai && ketQua.length === 0 && (
              <p style={{ marginTop: 32 }}>
                Không có dự án phù hợp.{" "}
                <button type="button" className="da-xoa" onClick={() => setThamSo({}, { replace: true })}>Xoá bộ lọc</button>
              </p>
            )}

            <div className="da-luoi">
              {ketQua.slice(0, soHien).map((d) => (
                <Link key={d.slug} to={`/duan/${d.slug}`} className="da-the">
                  <span className="da-hinh"><img src={d.anh[0]} alt={d.ten} loading="lazy" /></span>
                  <h3>{d.ten}</h3>
                  <p>{d.noi}{d.anh.length > 1 ? `, ${d.anh.length} ảnh` : ""}</p>
                </Link>
              ))}
            </div>

            {ketQua.length > soHien && (
              <div style={{ textAlign: "center", marginTop: 40 }}>
                <button type="button" className="da-nut" onClick={() => setSoHien(soHien + MOI_LAN)}>
                  Xem thêm {Math.min(MOI_LAN, ketQua.length - soHien)} dự án
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="da-buoc">
          <div className="da-khung">
            <h2>Từ xưởng đến công trình</h2>
            <ol>
              {congDoan.map((c) => (
                <li key={c.ten}>
                  <img src={c.anh} alt={c.ten} loading="lazy" />
                  <b>{c.ten}</b>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <LienHeCuoi />
      </main>
      <Footer />
    </>
  );
};

export default DuAn;
