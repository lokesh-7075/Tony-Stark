import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Tony Stark Hotel Management System.
        <span> All rights reserved.</span>
      </p>
    </footer>
  );
};

export default Footer;
