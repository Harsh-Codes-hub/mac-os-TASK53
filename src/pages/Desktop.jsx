import Dock from "../components/Dock";
import Nav from "../components/Nav";
import PdfWindow from "../components/windows/PdfWindow";

const Desktop = () => {
  return (
    <section className="desktop">
      <Nav />
      <Dock />
      <PdfWindow />
    </section>
  );
};

export default Desktop;
