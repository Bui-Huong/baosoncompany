import React from "react";

// Ảnh đại diện của bài (bài video thì hiện khung hình đầu kèm nút ▶)
const AnhBia = ({ bai, className = "" }) => (
  <div className={`relative overflow-hidden bg-gray-100 ${className}`}>
    {bai.video ? (
      <>
        <video src={`${bai.video}#t=1`} muted playsInline preload="metadata" className="h-full w-full object-cover" />
        <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 text-xs text-white">▶ Video</span>
      </>
    ) : (
      <img
        src={bai.anhBia}
        alt={bai.title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    )}
    {bai.anh.length > 0 && (
      <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs text-white">
        📷 {bai.anh.length + 1}
      </span>
    )}
  </div>
);

export default AnhBia;
