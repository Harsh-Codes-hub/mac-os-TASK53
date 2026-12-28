import MacWindow from "./MacWindow";
import { milestonesData } from "../../data/milestonesData";
import "./calender.scss";

const CalCard = ({year, isCompleted, milestoneTitle, shortDescription}) => {
  return (
    <article className="calCard">
    <div className="calCardHeader">
      <span className="milestoneYear">{year}</span>
      <i className={`ri-checkbox${isCompleted? "-circle-line check" : "-blank-circle-line uncheck"}`}></i>
    </div>
    <h3 className="milestoneTitle">{milestoneTitle}</h3>
    <span className={`milestoneTag ${isCompleted? "completed": "planned"}`}>{isCompleted? "Achieved" : "Planned"}</span>
    <p className="milestoneDesc">{shortDescription}</p>
  </article>
  );
};

const CalenderWindow = ({ setWindowsState }) => {
  return (
    <MacWindow
      title={"Calender"}
      height="60vh"
      width="60vw"
      windowName={"calender"}
      setWindowsState={setWindowsState}
    >
      <div className="calender-window">
        <h3 className="calenderTitle center">Milestones</h3>
        <h5 className="calenderSubTitle center">
          Thing's I've achieved and goals I'm working towards
        </h5>
        <div className="milestone-container">
          <div className="filter-bar">
            <span className="cal-filter-btn">All</span>
            <span className="cal-filter-btn">2025</span>
            <span className="cal-filter-btn">2026</span>
            <span className="cal-filter-btn">2027</span>
          </div>
          <div className="calenderCards">
            {
              milestonesData.map((e) => <CalCard key={`MilestoneID${e.id}`} {...e}/>)
            }
          </div>
        </div>
      </div>
    </MacWindow>
  );
};

export default CalenderWindow;
