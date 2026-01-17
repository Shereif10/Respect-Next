"use client";

export default function ContactFormSection() {
  return (
    <section className="contact-form-section">
      <div className="mainContainer">
        {/* ===== Columns Row ===== */}
        <div className="contact-columns">
          {/* ===== Left Column ===== */}
          <div className="contact-left">
            <div className="contact-left-inner">
              <h3>Reach Out Directly</h3>

              <div className="contact-box">
                <i className="fa-regular fa-envelope-open"></i>
                <div className="contact-box-content">
                  <strong>Email</strong>
                  <p>hello@yourstudio.com</p>
                </div>
              </div>

              <div className="contact-box">
                <i className="fa-brands fa-whatsapp"></i>
                <div className="contact-box-content">
                  <strong>Whatsapp</strong>
                  <p>+2011125664</p>
                </div>
              </div>

              <div className="contact-box">
                <i className="fa-solid fa-phone"></i>
                <div className="contact-box-content">
                  <strong>Phone</strong>
                  <p>+2011125664</p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Right Column ===== */}
          <div className="contact-right">
            <div className="contact-right-inner">
              <h3>Send us a message</h3>

              <form id="contact-form">
                <div className="form-row">
                  <div>
                    <label htmlFor="name">Full Name</label>
                    <input type="text" id="name" placeholder="Ahmed Mohamed" />
                  </div>

                  <div>
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="topic">Select Topic</label>
                  <div className="select-wrapper">
                    <select id="topic">
                      <option>Select a topic</option>
                      <option>Branding</option>
                      <option>Website</option>
                      <option>Marketing</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={6}
                    placeholder="Write your message here..."
                  ></textarea>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* ===== Independent Button Row ===== */}
        <div className="contact-actions">
          <button type="submit" form="contact-form">
            Send Message
            <i className="fa-regular fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </section>
  );
}
