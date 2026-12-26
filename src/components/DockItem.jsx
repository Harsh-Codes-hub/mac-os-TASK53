import "./dock.scss";

const DockItem = ({iconName, iconClass, setWindowsState }) => {
  return (
    <figure className={`icon ${iconName}`} onClick={() => { 
      setWindowsState(state => ({...state, [iconName]: true})) 
      console.log(iconName);
      }}>
      <i className={`${iconClass}`}></i>
    </figure>
  );
};

export default DockItem;
