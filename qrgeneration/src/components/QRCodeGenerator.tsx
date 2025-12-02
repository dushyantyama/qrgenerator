import { useState, useRef } from 'react'
import QRCode from 'qrcode.react'
import html2canvas from 'html2canvas'
import MarriageTemplate from './templates/MarriageTemplate'
import LoveTemplate from './templates/LoveTemplate'
import BirthdayTemplate from './templates/BirthdayTemplate'
import GraduationTemplate from './templates/GraduationTemplate'
import GarbaTemplate from './templates/GarbaTemplate'
import NormalTemplate from './templates/NormalTemplate'
import '../styles/QRCodeGenerator.css'

type TemplateType = 'marriage' | 'love' | 'birthday' | 'graduation' | 'garba' | 'normal'

interface QRData {
  text: string
  template: TemplateType
}

const QRCodeGenerator = () => {
  const [text, setText] = useState('')
  const [template, setTemplate] = useState<TemplateType>('normal')
  const [qrData, setQrData] = useState<QRData | null>(null)
  const qrRef = useRef<HTMLDivElement>(null)

  const handleGenerateQR = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim()) {
      setQrData({ text, template })
    }
  }

  const downloadQR = async () => {
    if (qrRef.current) {
      try {
        const canvas = await html2canvas(qrRef.current, {
          backgroundColor: '#ffffff',
          scale: 2,
        })
        const link = document.createElement('a')
        link.href = canvas.toDataURL('image/png')
        link.download = `qr-code-${template}-${Date.now()}.png`
        link.click()
      } catch (error) {
        console.error('Failed to download QR code:', error)
      }
    }
  }

  const templates = {
    marriage: MarriageTemplate,
    love: LoveTemplate,
    birthday: BirthdayTemplate,
    graduation: GraduationTemplate,
    garba: GarbaTemplate,
    normal: NormalTemplate,
  }

  const SelectedTemplate = qrData ? templates[qrData.template] : null

  return (
    <div className="qr-generator-container">
      <header className="header">
        <h1>✨ Themed QR Code Generator ✨</h1>
        <p>Create beautiful QR codes with personalized templates</p>
      </header>

      <div className="main-content">
        <div className="input-section">
          <form onSubmit={handleGenerateQR}>
            <div className="form-group">
              <label htmlFor="text-input">Enter Text or URL:</label>
              <textarea
                id="text-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter the text you want to encode in the QR code..."
                rows={4}
              />
            </div>

            <div className="form-group">
              <label htmlFor="template-select">Choose Template:</label>
              <select
                id="template-select"
                value={template}
                onChange={(e) => setTemplate(e.target.value as TemplateType)}
              >
                <option value="normal">📋 Normal QR</option>
                <option value="love">💕 Love QR</option>
                <option value="marriage">💍 Marriage QR</option>
                <option value="birthday">🎂 Birthday QR</option>
                <option value="graduation">🎓 Graduation QR</option>
                <option value="garba">🪞 Garba Night QR</option>
              </select>
            </div>

            <button type="submit" className="generate-btn">
              Generate QR Code
            </button>
          </form>
        </div>

        <div className="output-section">
          {qrData && SelectedTemplate ? (
            <div className="qr-result" ref={qrRef}>
              <SelectedTemplate text={qrData.text} />
              <button onClick={downloadQR} className="download-btn">
                📥 Download QR Code
              </button>
            </div>
          ) : (
            <div className="placeholder">
              <p>Fill in the form and select a template to generate your QR code</p>
            </div>
          )}
        </div>
      </div>

      <div className="hidden">
        {qrData && (
          <div className="qr-download">
            <QRCode value={qrData.text} size={256} level="H" />
          </div>
        )}
      </div>
    </div>
  )
}

export default QRCodeGenerator
