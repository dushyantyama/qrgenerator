import QRCode from 'qrcode.react'
import '../../styles/GarbaTemplate.css'

interface TemplateProps {
  text: string
}

const GarbaTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="garba-template">
      <div className="garba-card">
        <div className="garba-header">
          <h2>🪞 Garba Night 🪞</h2>
          <div className="garba-decorations">
            <span>💃</span>
            <span>🎪</span>
            <span>💃</span>
          </div>
        </div>

        <div className="garba-content">
          <div className="mirror-decorations">
            <span className="mirror">✨</span>
            <span className="mirror">🌟</span>
            <span className="mirror">✨</span>
          </div>

          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#8b4513"
              bgColor="#fff"
            />
          </div>

          <p className="garba-message">Scan to join the celebration!</p>
          <div className="garba-line"></div>
          <p className="dancers">💃 🎉 🪈 🎶 💃</p>
        </div>

        <div className="garba-footer">
          <p>"Celebrate the rhythm of Garba"</p>
          <div className="traditional-pattern">🞤 🞤 🞤</div>
        </div>
      </div>
    </div>
  )
}

export default GarbaTemplate
