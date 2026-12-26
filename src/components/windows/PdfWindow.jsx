import MacWindow from "./MacWindow"
import "./pdf.scss"

const PdfWindow = ({setWindowsState}) => {
  return (
    <MacWindow title={"PDF"} width="30vw" height="50vh" windowName={"pdf"} setWindowsState={setWindowsState}>
      <div className="pdf-window">
        <embed src="/pdf.pdf"></embed>
      </div>
    </MacWindow>
  )
}

export default PdfWindow
