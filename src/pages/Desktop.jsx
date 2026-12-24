import Dock from "../components/Dock";
import Nav from "../components/Nav";
import ConsoleWindow from "../components/windows/ConsoleWindow";

const Desktop = () => {
  return (
    <section className="desktop">
      <Nav />
      <Dock />
      <ConsoleWindow/>
    </section>
  );
};

export default Desktop;
