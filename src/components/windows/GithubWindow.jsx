import MacWindow from "./MacWindow";
import { githubData } from "../../data/githubData";
import "./githubWindow.scss";

const GitCard = ({ image, name, description, stack, repo, demo }) => {
  return (
    <article className="card">
      <figure>
        <img src={image} alt={name} />
      </figure>
      <h3>{name}</h3>
      <p className="description">{description}</p>
      <div className="stack">
        {stack.map((e) => (
          <p className="stackItem" key={`${e}-tag]`}>
            {e}
          </p>
        ))}
      </div>
      <div className="urls">
        <a href={repo} target="_blank">
          Repository
        </a>
        <a href={demo} target="_blank">
          Demo
        </a>
      </div>
    </article>
  );
};

const GithubWindow = ({ setWindowsState}) => {
  return (
    <MacWindow
      title={"Github"}
      setWindowsState={setWindowsState}
      windowName={"github"}
    >
      <div className="cards">
        {githubData.map((git) => (
          <GitCard key={`RepoID-${git.id}ID`} {...git} />
        ))}
      </div>
    </MacWindow>
  );
};

export default GithubWindow;
