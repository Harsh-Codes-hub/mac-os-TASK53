import MacWindow from "./MacWindow";
import "./mail.scss";

const MailWindow = ({ setWindowsState }) => {
  const d = new Date();

  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(d);
  return (
    <MacWindow
      title={"Mail"}
      windowName={"mail"}
      height="70vh"
      width="50vw"
      setWindowsState={setWindowsState}
    >
      <div className="mail-window">
        <h3 className="mailTitle">
          Hey, let's connect! <span>Inbox x</span>
        </h3>
        <div className="mailHeader">
          <div className="mailHeaderLeft">
            <img
              src="https://lh3.googleusercontent.com/a/ACg8ocJghQ3sPnjSARfckV4vtgVCIaBK1UjYiCBmNokKSe0qMm9l1WZ5=s288-c-no"
              alt="image"
              className="mailAvatar"
            />
          </div>
          <div className="mailHeaderRight">
            <div className="mailDetail">
              <h4 className="senderName">Harsh Gajrani</h4>
              <h6 className="mailReceiver">
                to Viewer <i className="ri-arrow-down-s-fill"></i>
              </h6>
            </div>
            <h5 className="senderEmail">&lt;harshgajrani23@gmail.com&gt;</h5>
            <h6 className="mailDate">{formatted}</h6>
          </div>
        </div>
        <div className="mailBody">
          <div className="para">
            <p>
              I'm always excited to meet people who enjoy building things,
              exploring ideas, and bringing creative visions to life.
            </p>
          </div>
          <div className="para">
            <p>
              I'm interested in collaborating on projects that combine
              technology, creativity, and storytelling. Whether it's developing
              an interactive experience, experimenting with game development,
              creating visual content, or exploring something entirely new, I'm
              always open to interesting ideas.
            </p>
          </div>
          <div className="para">
            <h4>Things I'm interested in</h4>
            <ul>
              <li>
                <p>
                  Development: Web development, interactive applications, and
                  game development.
                </p>
              </li>
              <li>
                <p>
                  Creative work: Video editing, motion graphics, and visual
                  design.
                </p>
              </li>
              <li>
                <p>
                  Storytelling: Screenwriting, filmmaking, and creative
                  world-building.
                </p>
              </li>
            </ul>
          </div>
          <div className="para">
            <h4>Open to</h4>
            <p>
              Creative collaborations, interesting projects, freelance
              opportunities, and exchanging ideas with fellow creators.
            </p>
          </div>
          <div className="para">
            <h3>
              Have something interesting in mind? I'd love to hear about it.
            </h3>
            <h3>Let's make something worth remembering!</h3>
          </div>
        </div>
      </div>
    </MacWindow>
  );
};

export default MailWindow;
