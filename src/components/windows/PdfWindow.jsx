import MacWindow from "./MacWindow"
import "./pdf.scss"

const PdfWindow = () => {
  return (
    <MacWindow title={"PDF"}>
      <div className="pdf-window">
        <iframe src="/pdf.pdf"></iframe>
      </div>
    </MacWindow>
  )
}

export default PdfWindow
