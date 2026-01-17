"use client";

const teamCards = [
  { img: "/assets/horse-green.png", title: "Our Team", desc: "description" },
  { img: "/assets/horse-green.png", title: "Our Team", desc: "description" },
  { img: "/assets/horse-green.png", title: "Our Team", desc: "description" },
  { img: "/assets/horse-green.png", title: "Our Team", desc: "description" },
  { img: "/assets/horse-green.png", title: "Our Team", desc: "description" },
];

export default function OurTeam() {
  return (
    <section className="our-team">
      <h2>Our Team</h2>

      <p className="our-team-text">
        We are a small, focused team of designers, strategists, and creatives.
        Each member brings a thoughtful mindset, a respect for detail, and a
        shared belief in meaningful work.
      </p>

      {/* Carousel */}
      <div className="team-carousel">
        <div className="team-track">
          {[...teamCards, ...teamCards].map((item, index) => (
            <div className="team-card" key={index}>
              <img src={item.img} alt={item.title} />
              <h4>{item.title}</h4>
              <span>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
