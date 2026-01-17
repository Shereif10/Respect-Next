"use client";

export default function ContactExploreSection() {
  return (
    <section className="contact-explore-section">
      <div className="mainContainer contact-explore-wrapper">
        {/* ===== Find Us ===== */}
        <div className="find-us">
          <h3 className="section-title">Find Us and Explore our work</h3>

          <div className="apps-wrapper">
            {/* Column 1 */}
            <div className="apps-column">
              <div className="app-item">
                <img src="/assets/linkedin.png" alt="LinkedIn" />
                <div className="app-content">
                  <h4>LinkedIn</h4>
                  <span>Updates</span>
                </div>
              </div>

              <div className="app-item">
                <img src="/assets/behance.png" alt="Behance" />
                <div className="app-content">
                  <h4>Behance</h4>
                  <span>Case Studies</span>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="apps-column">
              <div className="app-item">
                <img src="/assets/dribble.png" alt="Dribbble" />
                <div className="app-content">
                  <h4>Dribbble</h4>
                  <span>Shots</span>
                </div>
              </div>

              <div className="app-item">
                <img src="/assets/tiktok.png" alt="TikTok" />
                <div className="app-content">
                  <h4>TikTok</h4>
                  <span>Behind the scene</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Our Place ===== */}
        <div className="our-place">
          <h3 className="section-title">Our Place</h3>

          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.3103366959067!2d31.021604799999995!3d30.027953399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14585a42f4d61cc9%3A0xdb49779be3815311!2s26th%20of%20July%20Corridor%2C%203292613!5e0!3m2!1sen!2seg!4v1768414103744!5m2!1sen!2seg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
