export default function OurVision() {
  return (
    <section className="about-card vision-card">
      {/* Title */}
      <h3 className="vision-title">Our Vision</h3>

      {/* Content Row */}
      <div className="vision-content">
        {/* Image */}
        <div className="vision-image">
          <img src="/assets/bird.png" alt="Our Vision" />
        </div>

        {/* Text */}
        <div className="vision-text">
          <p>
            We believe growth comes from understanding, not judgment. Mistakes
            are part of every journey, and learning from them is what builds
            stronger work. We approach challenges with openness, flexibility,
            and the willingness to improve continuously.
          </p>
        </div>
      </div>
    </section>
  );
}
