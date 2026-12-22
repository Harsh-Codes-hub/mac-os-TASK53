import { useState, useEffect } from "react";
import MacWindow from "./MacWindow";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import "./note.scss";

const Note = () => {
  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("./note.txt")
      .then((res) => res.text())
      .then((text) => setMarkdown(text));
  }, []);

  return (
    <MacWindow title={"Note"} height="50vh">
      <div className="note-window">
        {markdown ? (
          <SyntaxHighlighter language="typescript" style={atomOneDark}>
            {markdown}
          </SyntaxHighlighter>
        ) : (
          <p>loading</p>
        )}
      </div>
    </MacWindow>
  );
};

export default Note;
