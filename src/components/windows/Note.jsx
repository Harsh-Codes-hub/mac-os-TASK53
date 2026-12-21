import { useState, useEffect } from "react";
import MacWindow from "./MacWindow";
import Markdown from "react-markdown";
import "./note.scss"

const Note = () => {
  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("./note.txt")
      .then((res) => res.text())
      .then((text) => setMarkdown(text));
  }, []);

  return (
    <MacWindow title={"Note"}>
      <div className="note-window">
        {markdown ? <Markdown>{markdown}</Markdown> : <p>loading</p>}
      </div>
    </MacWindow>
  );
};

export default Note;
