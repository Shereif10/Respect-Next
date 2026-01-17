"use client";

const works = [
  {
    title: "Websites & SEO",
    img: "/assets/website.png",
    className: "work-website",
  },
  {
    title: "Printing",
    img: "/assets/printing.png",
    className: "work-printing",
  },
  {
    title: "Marketing Strategy",
    img: "/assets/marketing.png",
    className: "work-marketing",
  },
  {
    title: "Paid Ads",
    img: "/assets/paid.png",
    className: "work-paid",
  },
  {
    title: "Content & Production",
    img: "/assets/content.png",
    className: "work-content",
  },
  {
    title: "Digital Marketing",
    img: "/assets/digital.png",
    className: "work-digital",
  },
];

export default function OurWork() {
  return (
      <section className="our-work">
        <div className="our-work-header">
          <h2>
            Our work,
            <br />
            respectfully done
          </h2>
        </div>

        <div className="our-work-grid">
          {works.map((item, index) => (
            <div key={index} className={`work-card ${item.className}`}>
              <h3>{item.title}</h3>

              <div className="work-image">
                <img src={item.img} alt={item.title} />
              </div>
            </div>
          ))}
        </div>
      </section>
  );
}
