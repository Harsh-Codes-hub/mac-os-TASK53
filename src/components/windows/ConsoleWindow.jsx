import MacWindow from "./MacWindow"
import * as TerminalModule from "react-console-emulator"
import "./console.scss"

const Terminal = TerminalModule.default.default

const commands = {
  whoami: {
    description: "Identify the person behind this workstation.",
    fn: () => "FRAG (Harsh) | Developer, Creator & Digital Architect."
  },

  about: {
    description: "A little introduction.",
    fn: () =>
      "I'm Frag. I build digital experiences, explore creative technologies, and turn ideas into reality."
  },

  skills: {
    description: "Display technical interests and skills.",
    fn: () =>
      "DEVELOPMENT: HTML, CSS, SCSS, JavaScript, React, Node.js\nCREATIVE: UI/UX, Motion Graphics, Video Editing, Graphic Design\n3D & INTERACTIVE: Blender, Godot"
  },

  projects: {
    description: "Explore selected projects.",
    fn: () =>
      "01. Weatherly - Weather application\n02. Productivity Dashboard - Personal productivity system\n03. Contact List - React application\n04. E-commerce Store - API integrated storefront\n05. Windows Desktop Mimic - Web-based desktop experience"
  },

  studio: {
    description: "Discover creative ventures.",
    fn: () =>
      "FRAG.VVED - Personal creative and development identity.\nRIFT OF FABLES - Collaborative creative studio.\nBUILD. WORLDS. CREATE. LEARN."
  },

  interests: {
    description: "Explore things that inspire me.",
    fn: () =>
      "CINEMA | SCREENWRITING | GAME DEVELOPMENT | DESIGN | MOTION GRAPHICS | MUSIC | TECHNOLOGY"
  },

  philosophy: {
    description: "Read my creative philosophy.",
    fn: () =>
      '"Quality over quantity. Build with intention, create with curiosity, and never stop learning."'
  },

  socials: {
    description: "Find me around the internet.",
    fn: () =>
      "Instagram: @frag_vved\nCreative Studio: @wearefabulists"
  },

  status: {
    description: "Check current workstation status.",
    fn: () =>
      "STATUS: Creating\nMODE: Learning & Building\nMINDSET: Always Curious\nSYSTEM: Operational"
  },
}

const ConsoleWindow = ({setWindowsState}) => {
  return (
    <MacWindow title="Console" height="45vh" setWindowsState={setWindowsState} windowName={"console"}>
      <div className="console-window">
        <Terminal
          commands={commands}
          welcomeMessage={
            "FRAG OS [Version 1.0.0]\n(c) FRAG.VVED. All rights reserved.\n\nWelcome to my workstation.\nType a command to explore."
          }
          className = "root"
          contentClassName = "content"
          promptLabel="frag@workstation:~$"
          promptLabelClassName="prompt"
          inputClassName="input"
          inputTextClassName="inputText"
          inputAreaClassName="inputArea"
        />
      </div>
    </MacWindow>
  )
}

export default ConsoleWindow