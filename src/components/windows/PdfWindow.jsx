import MacWindow from "./MacWindow"
import "./pdf.scss"

const PdfWindow = () => {
  return (
    <MacWindow title={"PDF"} width="30vw" height="50vh">
      <div className="pdf-window">
        <embed src="/pdf.pdf"></embed>
      </div>
    </MacWindow>
  )
}

export default PdfWindow
