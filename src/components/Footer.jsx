import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-text">
            © {new Date().getFullYear()} DocSafe | AI + Blockchain Document Authentication
          </p>
          <p className="footer-credit">
            Built with ❤️ by Janani
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;