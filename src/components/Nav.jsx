import DateTime from "./DateTime";
import "./nav.scss";

const Nav = () => {
  return (
    <nav className="nav">
      <div className="left">
        <figure className="apple-icon">
          <i className="ri-apple-fill"></i>
        </figure>
        <div className="nav-item">
          <p>Harsh Gajrani</p>
        </div>
        <div className="nav-item">
          <p>File</p>
        </div>
        <div className="nav-item">
          <p>Window</p>
        </div>
        <div className="nav-item">
          <p>Terminal</p>
        </div>
      </div>
      <div className="right">
        <figure className="nav-icon">
          <i className="ri-wifi-fill"></i>
        </figure>
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  );
};

export default Nav;
