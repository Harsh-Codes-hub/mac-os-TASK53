import Dock from "../components/Dock";
import Nav from "../components/Nav";
import Note from "../components/windows/Note";

const Desktop = () => {
  return (
    <section className="desktop">
      <Nav />
      <Dock />
      <Note />
    </section>
  );
};

export default Desktop;
