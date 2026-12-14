import "./dock.scss"
import { dockItemData } from "../../data/dockItemData"
import DockItem from "./DockItem"

const Dock = () => {
  return (
    <footer className="dock">
      {dockItemData.map((item) => <DockItem key={`iconID${item.id}`} {...item}/>)}
    </footer>
  )
}

export default Dock
