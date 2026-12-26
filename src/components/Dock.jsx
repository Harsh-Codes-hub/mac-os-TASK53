import "./dock.scss"
import { dockItemData } from "../data/dockItemData"
import DockItem from "./DockItem"

const Dock = ({setWindowsState}) => {
  return (
    <footer className="dock">
      {dockItemData.map((item) => <DockItem key={`iconID${item.id}`} {...item} setWindowsState={setWindowsState}/>)}
    </footer>
  )
}

export default Dock
