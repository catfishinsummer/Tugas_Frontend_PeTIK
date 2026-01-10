import { Component } from "react";
import "./Footer.css";

class Footer extends Component {
  render() {
    return (
      <footer className="footer-container">
        <div className="footer-content">
          <h3>Copyright &copy; 2026 Developed by {this.props.nama}</h3>
          <span className="footer-note">
            Made with <span className="heart">&#10084;</span>
          </span>
        </div>
      </footer>
    );
  }
}

export default Footer;