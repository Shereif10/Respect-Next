"use client";

import Footer from "@/components/Footer/Footer";

const services = [
  {
    title: "Printing",
    img: "/assets/printing.png",
  },
  {
    title: "Websites & SEO",
    img: "/assets/website.png",
  },
  {
    title: "Marketing Strategy",
    img: "/assets/marketing.png",
  },
  {
    title: "Paid Ads",
    img: "/assets/paid.png",
  },
  {
    title: "Content & Production",
    img: "/assets/mobileServices.png",
  },
  {
    title: "Digital Marketing",
    img: "/assets/lambServices.png",
  },
];

export default function ServicesPage() {
  return (
    <section className="services-page">
      <div className="mainContainer">
        {/* Header */}
        <h1 className="services-title">
          Our work,
          <br />
          respectfully done
        </h1>

        {/* Cards */}
        <div className="services-list">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <h3>{service.title}</h3>

              <img src={service.img} alt={service.title} />
            </div>
          ))}
        </div>

        <Footer />
      </div>
    </section>
  );
}
