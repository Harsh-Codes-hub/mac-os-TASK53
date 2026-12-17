import { Rnd } from "react-rnd";
import "./window.scss";

const MacWindow = () => {
  return (
    <Rnd>
      <article className="window">
        <div className="nav">
          <div className="dots">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title"><p>Harsh -zzh</p></div>
        </div>
        <div className="window-content"></div>
      </article>
    </Rnd>
  );
};

export default MacWindow;
