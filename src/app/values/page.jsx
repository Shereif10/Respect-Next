"use client";

import Footer from "@/components/Footer/Footer";

const values = [
  {
    title: "Forgiveness",
    img: "/assets/flower-green.png",
    desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  },
  {
    title: "Humility",
    img: "/assets/pharoh-green.png",
    desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  },
  {
    title: "Peace",
    img: "/assets/horse-green.png",
    desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  },
  {
    title: "Love",
    img: "/assets/heart-green.png",
    desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  },

  {
    title: "Humanity",
    img: "/assets/men-green.png",
    desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  },
  // {
  //   title: "Heritage",
  //   img: "/assets/pharoh-green.png",
  //   desc: "We believe growth comes from understanding, not judgment. Mistakes are part of every journey, and learning from them is what builds stronger work. We approach challenges with openness, flexibility, and the willingness to improve continuously.",
  // },
];

export default function Values() {
  return (
    <div className="mainContainer">
      <section className="values-page">
        <div className="core-values-header">
          <h2>Core Values</h2>
          <p>
            Values upon which identity is built… and are reflected in every
            detail of <br /> the work
          </p>
        </div>
        {values.map((item, index) => (
          <div
            key={index}
            className={`value-card ${index % 2 !== 0 ? "reverse" : ""}`}
          >
            {/* Image + title */}
            <div className="value-image">
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
            </div>

            {/* Text */}
            <div className="value-text">
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
        <Footer />
      </section>
    </div>
  );
}
