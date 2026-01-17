"use client";

import { useEffect, useRef } from "react";

const cards = [
  {
    img: "/assets/horse-green.png",
    imgActive: "/assets/horse-yellow.png",
    title: "Peace",
    desc: "Values upon which identity is built... and are reflected in every detail",
  },
  {
    img: "/assets/flower-green.png",
    imgActive: "/assets/flower-yellow.png",
    title: "Forgiveness",
    desc: "Giving without expecting anything in return, and believing in growth.",
  },
  {
    img: "/assets/heart-green.png",
    imgActive: "/assets/heart-yellow.png",
    title: "Love",
    desc: "The heart sees and thinks before it beats.",
  },
  {
    img: "/assets/men-green.png",
    imgActive: "/assets/men-yellow.png",
    title: "Humanity",
    desc: "Respecting humans as the core of every meaningful identity.",
  },
  {
    img: "/assets/pharoh-green.png",
    imgActive: "/assets/pharoh-yellow.png",
    title: "Humility",
    desc: "Strength rooted in modesty and self-awareness.",
  },
];


export default function CoreValues() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cardsEls = containerRef.current.querySelectorAll(".card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } else {
            entry.target.classList.remove("active");
          }
        });
      },
      {
        root: null, // viewport
        threshold: 0.6, // لازم أغلب الكارت يدخل
        rootMargin: "0px -40% 0px -40%", // 👈 منطقة المنتصف
      }
    );

    cardsEls.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="core-values">
      <div className="mainContainer">
        <div className="core-values-header">
          <h2>Core Values</h2>
          <p>
            Values upon which identity is built… and are reflected in every
            detail of the work
          </p>
        </div>
      </div>
      <div className="carousel-viewport">
        <div ref={containerRef} className="cards-row">
          {[...cards, ...cards].map((card, index) => (
            <div key={index} className="card">
              <img
                src={card.img}
                alt={card.title}
                className="card-icon img-default"
              />

              <img
                src={card.imgActive}
                alt={card.title}
                className="card-icon img-active"
              />

              <h4>{card.title}</h4>

              <p className="card-desc">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
