import QRCode from 'qrcode.react'
import '../../styles/NormalTemplate.css'

interface TemplateProps {
  text: string
}

const NormalTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="normal-template">
      <div className="normal-card">
        <h2 className="normal-title">QR Code</h2>

        <div className="normal-content">
          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#000000"
              bgColor="#ffffff"
            />
          </div>
          <p className="normal-message">Scan to view</p>
        </div>
      </div>
    </div>
  )
}

export default NormalTemplate
