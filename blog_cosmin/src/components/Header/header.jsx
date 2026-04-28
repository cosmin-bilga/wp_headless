import "./header.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <div id="logo">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Wordpress-Logo.svg/960px-Wordpress-Logo.svg.png?_=20210511042647"></img>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/blog">Blog</Link>
      </nav>
    </header>
  );
}
