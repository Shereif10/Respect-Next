"use client";

export default function SocialMarquee() {
  const icons1 = [
    "/assets/facebook.png",
    "/assets/linkedin.png",
    "/assets/github.png",
    "/assets/discord.png",
    "/assets/dribble.png",
    "/assets/behance.png",
  ];

  const icons2 = [
    "/assets/youtube.png",
    "/assets/vk.png",
    "/assets/tiktok.png",
    "/assets/whatsapp.png",
    "/assets/snapchat.png",
    "/assets/pinterest.png",
  ];
  
  return (
    <section className="social-marquee">
      <div className="marquee-row marquee-left">
        <div className="marquee-track">
          {icons1.map((icon, i) => (
            <img key={i} src={icon} alt="" />
          ))}
          {icons1.map((icon, i) => (
            <img key={`dup-${i}`} src={icon} alt="" />
          ))}
        </div>
      </div>

      <div className="marquee-row marquee-right">
        <div className="marquee-track">
          {icons2.map((icon, i) => (
            <img key={i} src={icon} alt="" />
          ))}
          {icons2.map((icon, i) => (
            <img key={`dup-${i}`} src={icon} alt="" />
          ))}
        </div>
      </div>
    </section>
  );
}
