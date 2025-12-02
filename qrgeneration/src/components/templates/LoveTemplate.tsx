import QRCode from 'qrcode.react'
import '../../styles/LoveTemplate.css'

interface TemplateProps {
  text: string
}

const LoveTemplate = ({ text }: TemplateProps) => {
  return (
    <div className="love-template">
      <div className="love-card">
        <div className="hearts-top">
          <span>💕</span>
          <span>💗</span>
          <span>💕</span>
        </div>

        <h2 className="love-title">With Love 💕</h2>

        <div className="love-content">
          <div className="qr-wrapper">
            <QRCode
              value={text}
              size={200}
              level="H"
              includeMargin={true}
              fgColor="#ff1493"
              bgColor="#fff"
            />
          </div>
          <p className="love-message">Scan with love</p>
        </div>

        <div className="hearts-bottom">
          <span>💖</span>
          <span>💝</span>
          <span>💖</span>
        </div>
      </div>
    </div>
  )
}

export default LoveTemplate
