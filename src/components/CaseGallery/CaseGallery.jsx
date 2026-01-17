"use client";

import { useState, useEffect } from "react";

export default function CaseGallery({ images }) {
  if (!images || images.length === 0) return null;

  // ✅ غيرنا الاسم
  const [galleryImages, setGalleryImages] = useState(images);

  // لما المشروع يتغير، نرجّع الجاليري للأصل
  useEffect(() => {
    setGalleryImages(images);
  }, [images]);

  const handleImageClick = (clickedIndex) => {
    setGalleryImages((prev) => {
      const clickedImage = prev[clickedIndex];
      const rest = prev.filter((_, i) => i !== clickedIndex);
      return [clickedImage, ...rest];
    });
  };

  return (
    <section className="case-gallery">
      <div className="case-gallery-inner">
        <div className="stacked-images">
          {galleryImages.map((img, index) => {
            const scaleY = 1 - index * 0.1;

            return (
              <div
                key={index}
                className={`stacked-card ${index === 0 ? "active" : ""}`}
                style={{
                  transform: `
          translateX(${index * 70}px)
          scaleY(${scaleY})
        `,
                  zIndex: galleryImages.length - index,
                }}
                onClick={() => handleImageClick(index)}
              >
                <img src={img} alt="" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
