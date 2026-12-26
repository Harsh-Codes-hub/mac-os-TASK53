import { Rnd } from "react-rnd";
import "./window.scss";

const MacWindow = ({
  children,
  title,
  height = "40vh",
  width = "40vw",
  setWindowsState,
  windowName,
}) => {
  return (
    <Rnd
      default={{
        width: width,
        height: height,
        x: "300",
        y: "100",
      }}
    >
      <article className="window">
        <div className="nav">
          <div className="dots">
            <div
              className="dot red"
              onClick={() => {
                setWindowsState((state) => ({ ...state, [windowName]: false }));
              }}
            ></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title">
            <p>{title}</p>
          </div>
        </div>
        <div className="main-content">{children}</div>
      </article>
    </Rnd>
  );
};

export default MacWindow;
