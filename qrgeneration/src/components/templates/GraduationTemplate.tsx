import QRCode from 'qrcode.react'
import '../../styles/GraduationTemplate.css'

interface TemplateProps {
  text: string
}

const GraduationTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="graduation-template">
      <div className="graduation-card">
        <div className="caps">
          <span>🎓</span>
          <span>🎓</span>
          <span>🎓</span>
        </div>

        <h2 className="graduation-title">Congratulations! 🎓</h2>

        <div className="graduation-content">
          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#1a472a"
              bgColor="#fff"
            />
          </div>
          <p className="graduation-message">Scan to share the achievement</p>
        </div>

        <div className="diploma">
          <p>📜 Class of 2024</p>
        </div>
      </div>
    </div>
  )
}

export default GraduationTemplate
