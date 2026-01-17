export default function ProjectInsights({ project }) {
  const { caseStudy } = project || {};

  if (!caseStudy) return null;

  return (
    <section className="case-study-details">
      {/* ===== OUR ROLE ===== */}
      {caseStudy.role?.length > 0 && (
        <section className="case-section">
          <h3 className="case-title">Our Role</h3>
          <ul>
            {caseStudy.role.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ===== RESEARCH & INSIGHTS ===== */}
      {(caseStudy.insights?.key?.length > 0 ||
        caseStudy.insights?.focus?.length > 0) && (
        <section className="case-section">
          <h3 className="case-title">Research & Insights</h3>

          <div className="case-insights-grid">
            {caseStudy.insights?.key?.length > 0 && (
              <div>
                <h4 className="case-subtitle">Key Insights</h4>
                <ul>
                  {caseStudy.insights.key.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {caseStudy.insights?.focus?.length > 0 && (
              <div>
                <h4 className="case-subtitle">Research Focus</h4>
                <ul>
                  {caseStudy.insights.focus.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===== STRATEGY ===== */}
      {caseStudy.strategy && (
        <section className="case-section">
          <h3 className="case-title">Strategy Direction</h3>

          {caseStudy.strategy.quote && (
            <blockquote className="case-quote">
              “{caseStudy.strategy.quote}”
            </blockquote>
          )}

          {caseStudy.strategy.points?.length > 0 && (
            <ul>
              {caseStudy.strategy.points.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}

          {caseStudy.strategy.closing && (
            <p className="case-closing">{caseStudy.strategy.closing}</p>
          )}
        </section>
      )}
    </section>
  );
}
