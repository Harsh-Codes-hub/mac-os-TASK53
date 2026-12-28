import MacWindow from "./MacWindow";
import { linksData } from "../../data/linksData";
import "./links.scss";

const LinkTag = ({ link, iconClass, linkName }) => {
  return (
    <a href={link} target="_blank">
      <figure className={`${linkName} linkItem`}>
        <i className={`${iconClass}`}></i>
      </figure>
    </a>
  );
};

const LinksWindow = ({ setWindowsState }) => {
  return (
    <MacWindow
      title={"Social Links"}
      height="50vh"
      width="50vw"
      setWindowsState={setWindowsState}
      windowName={"links"}
    >
      <div className="links-window">
        <h3 className="linkTitle">Way to Me</h3>
        <h5 className="linkSubTitle">Some ways to connect with me...</h5>
        <div className="link-box">
          {linksData.map((e) => (
            <LinkTag key={`LinkID-${e.id}`} {...e} />
          ))}
        </div>
      </div>
    </MacWindow>
  );
};

export default LinksWindow;
