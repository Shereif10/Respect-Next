export default function CaseStudyDetails({ data }) {
  if (!data) return null;

  return (
    <section className="case-study-details">
      {/* Our Role */}
      <div className="case-block">
        <h3 className="case-title">Our Role</h3>
        <p className="case-intro">
          We were responsible for defining the full Marketing Strategy,
          including:
        </p>

        <ul>
          {data.role.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Research & Insights */}
      <div className="case-block">
        <h3 className="case-title">Research & Insights</h3>

        <div className="case-insights">
          <div>
            <h4>Key Insights</h4>
            <ul>
              {data.insights.key.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Research Focus</h4>
            <ul>
              {data.insights.focus.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Strategy Direction */}
      <div className="case-block">
        <h3 className="case-title">Strategy Direction</h3>

        <p className="case-quote">
          “{data.strategy.quote}”
        </p>

        <p className="case-intro">
          Instead of promoting features, the strategy emphasized:
        </p>

        <ul>
          {data.strategy.points.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <p className="case-closing">{data.strategy.closing}</p>
      </div>
    </section>
  );
}