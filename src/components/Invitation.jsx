import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import sandraImg from '../assets/sandra.png'

export default function Invitation({ onYes }) {
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 })
    const containerRef = useRef(null)

    const handleNoHover = () => {
        // Generate random position within a reasonable range (avoiding off-screen too far)
        // We'll move it relative to its initial position, or absolute within the container?
        // Let's use simple random offsets for simplicity and chaos.
        const randomX = (Math.random() - 0.5) * 300; // -150 to 150
        const randomY = (Math.random() - 0.5) * 300; // -150 to 150
        setNoBtnPosition({ x: randomX, y: randomY })
    }

    return (
        <div className="container" ref={containerRef}>
            <div className="content-wrapper">
                <div className="portrait-frame">
                    <img src={sandraImg} alt="Sandra" className="portrait-img" />
                </div>
                <div className="question-section">
                    <h1>Dearest Sandra Ihekire,</h1>
                    <p className="victorian-text">
                        On this most auspicious of occasions, I humbly beseech thee to grant me the honour
                        of thy affection. Wouldst thou, in thy gracious benevolence, consent to be my cherished Valentine?
                    </p>
                    <p className="signature">Thine most devoted admirer 🌹</p>
                </div>
            </div>
            <div className="buttons">
                <button className="btn btn-yes" onClick={onYes}>
                    Yes, with all my heart! 💖
                </button>
                <motion.button
                    className="btn btn-no"
                    animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onMouseEnter={handleNoHover}
                    onClick={handleNoHover} // Just in case they manage to click it
                >
                    Nay, good sir 😢
                </motion.button>
            </div>
        </div>
    )
}
