import Dock from "../components/Dock";
import Nav from "../components/Nav";
import MacWindow from "../components/windows/MacWindow";

const Desktop = () => {
  return (
    <section className="desktop">
      <Nav />
      <Dock />
      <MacWindow>
        hello
      </MacWindow>
    </section>
  );
};

export default Desktop;
