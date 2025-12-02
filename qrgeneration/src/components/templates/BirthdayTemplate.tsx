import QRCode from 'qrcode.react'
import '../../styles/BirthdayTemplate.css'

interface TemplateProps {
  text: string
}

const BirthdayTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="birthday-template">
      <div className="birthday-card">
        <div className="balloons">
          <span className="balloon">🎈</span>
          <span className="balloon">🎉</span>
          <span className="balloon">🎈</span>
          <span className="balloon">🎊</span>
          <span className="balloon">🎈</span>
        </div>

        <h2 className="birthday-title">Happy Birthday! 🎂</h2>

        <div className="birthday-content">
          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#ff6b6b"
              bgColor="#fff"
            />
          </div>
          <p className="birthday-message">Scan to celebrate!</p>
        </div>

        <div className="confetti">
          <span>🎉</span>
          <span>🎊</span>
          <span>🎁</span>
          <span>🎀</span>
          <span>🎉</span>
        </div>
      </div>
    </div>
  )
}

export default BirthdayTemplate
