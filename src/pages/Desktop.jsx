import { useState } from "react";

import Dock from "../components/Dock";
import Nav from "../components/Nav";
import GithubWindow from "../components/windows/GithubWindow";
import NoteWindow from "../components/windows/NoteWindow";
import PdfWindow from "../components/windows/PdfWindow";
import LinksWindow from "../components/windows/LinksWindow";
import SpotifyWindow from "../components/windows/SpotifyWindow";
import ConsoleWindow from "../components/windows/ConsoleWindow";
import CalenderWindow from "../components/windows/CalenderWindow";
import MailWindow from "../components/windows/MailWindow";

const Desktop = () => {
  const [windowsState, setWindowsState] = useState({
    github: false,
    note: false,
    pdf: false,
    spotify: false,
    links: false,
    mail: false,
    calender: false,
    console: false,
  });
  return (
    <main className="desktop">
      <Nav />
      <Dock setWindowsState={setWindowsState} />
      {windowsState.github && (
        <GithubWindow setWindowsState={setWindowsState} />
      )}
      {windowsState.note && <NoteWindow setWindowsState={setWindowsState} />}
      {windowsState.pdf && <PdfWindow setWindowsState={setWindowsState} />}
      {windowsState.links && <LinksWindow setWindowsState={setWindowsState} />}
      {windowsState.spotify && (
        <SpotifyWindow setWindowsState={setWindowsState} />
      )}
      {windowsState.console && (
        <ConsoleWindow setWindowsState={setWindowsState} />
      )}
      {windowsState.calender && (
        <CalenderWindow setWindowsState={setWindowsState} />
      )}
      {windowsState.mail && <MailWindow setWindowsState={setWindowsState} />}
    </main>
  );
};

export default Desktop;
