import QRCode from 'qrcode.react'
import '../../styles/MarriageTemplate.css'

interface TemplateProps {
  text: string
}

const MarriageTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="marriage-template">
      <div className="marriage-card">
        <div className="marriage-header">
          <h2>💍 Our Love Story 💍</h2>
          <div className="flowers">
            <span>🌹</span>
            <span>🌺</span>
            <span>🌹</span>
          </div>
        </div>

        <div className="marriage-content">
          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#c41e3a"
              bgColor="#fff"
            />
          </div>
          <p className="marriage-text">Scan to share our special moment</p>
          <div className="decorative-line"></div>
          <p className="couple-text">👰 💑 🤵</p>
        </div>

        <div className="marriage-footer">
          <p>"Forever starts today"</p>
        </div>
      </div>
    </div>
  )
}

export default MarriageTemplate
