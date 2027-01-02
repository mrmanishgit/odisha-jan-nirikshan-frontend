// Presentational scaffold; behavior and accessibility to be implemented.
export default function Footer({ children, className = '', ...props }) {
  return( 
  <footer className={`footer ${className}`} {...props}>
     <div className="footer__inner">
      <div className="footer__brand">
        <h2>Odisha Jan Nirikshan</h2>
        <p>
          Together for a Developed Odisha.
          Empowering citizens to participate in development.
        </p>
      </div>
      <div className="footer__links">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/faq">FAQs</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
      </div>
      <div className="footer__contact">
        <h3>Contact Us</h3>
        <p>Email: [Official Email] </p>
        <p>Phone: [Official Contact Number] </p>
      </div>
    </div>
    <div className="footer__bottom">
      <p>
        &copy; 2027 Odisha Jan Nirikshan.All Rights Reserved.
      </p>
      <div className="footer__bottom-links">
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms & Conditions</a>
      </div>
    </div>
  </footer>
  );
}
