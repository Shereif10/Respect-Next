import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      {/* النص الكبير */}
      <div className="footer-center">
        <img
          src="/assets/respectThePast.png"
          alt="Respect the past, Shape the future"
          className="footer-image"
        />
      </div>

      {/* الجزء السفلي */}
      <div className="footer-bottom">
        <div className="footer-contacts">Contacts</div>

        <div className="footer-socials">
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-linkedin-in"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-snapchat-ghost"></i>
          <i className="fab fa-whatsapp"></i>
        </div>
      </div>
    </footer>
  );
}
