import "./dock.scss";

const DockItem = ({iconName, iconClass }) => {
  return (
    <figure className={`icon ${iconName}`}>
      <i className={`${iconClass}`}></i>
    </figure>
  );
};

export default DockItem;
