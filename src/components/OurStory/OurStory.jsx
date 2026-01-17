export default function OurStory() {
  return (
    <section className="our-story">
      {/* Text */}
      <div className="our-story-text">
        <h2>Our Story</h2>

        <p>
          This brand was born from a simple belief:
          <br />
          Marketing doesn’t have to be loud to be effective.
        </p>

        <p>
          We started with a desire to create work that feels respectful – to
          people, to culture, and to time. Inspired by values rooted in humanity
          and tradition, we chose a path focused on calm growth, thoughtful
          design, and long-term impact.
        </p>
      </div>

      {/* Images Row */}
      <div className="our-story-images">
        <img
          src="/assets/respectOneLine.png"
          alt="Respect the past shape the future"
          className="story-respect"
        />

        <img
          src="/assets/greenLogo.png"
          alt="Story mark"
          className="story-mark"
        />
      </div>
    </section>
  );
}
