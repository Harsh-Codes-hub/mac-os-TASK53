import Dock from "../components/Dock";
import Nav from "../components/Nav";
import GithubWindow from "../components/windows/GithubWindow";

const Desktop = () => {
  return (
    <section className="desktop">
      <Nav />
      <Dock />
      <GithubWindow/>
    </section>
  );
};

export default Desktop;
