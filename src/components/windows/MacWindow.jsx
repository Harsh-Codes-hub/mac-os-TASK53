import { Rnd } from "react-rnd";
import "./window.scss";

const MacWindow = ({children, title}) => {
  return (
    <Rnd default={{
      width: "40vw",
      height: "40vh",
      x: "300",
      y: "100",
    }}>
      <article className="window">
        <div className="nav">
          <div className="dots">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title"><p>{title}</p></div>
        </div>
        <div className="main-content">
          {children}
        </div>
      </article>
    </Rnd>
  );
};

export default MacWindow;
