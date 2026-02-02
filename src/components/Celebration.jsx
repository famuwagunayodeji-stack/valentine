import { useEffect } from 'react'
import confetti from 'canvas-confetti'
import flowerImg from '../assets/flower.png'
import giftImg from '../assets/gift.png'
import userPortrait from '../assets/user-portrait.png'
import sandraPortrait from '../assets/sandra-smiling.png'

export default function Celebration() {
    useEffect(() => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }, [])

    return (
        <div className="container celebration-container">
            <div className="celebration-message">
                <h1>Yay! I knew you'd say yes! ❤️</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                    Can't wait to celebrate with you!
                </p>
            </div>
            <div className="couple-portraits">
                <img src={userPortrait} alt="Your Ghibli Portrait" className="couple-img facing-right" />
                <img src={sandraPortrait} alt="Sandra's Ghibli Portrait" className="couple-img facing-left" />
            </div>
            <div className="assets-container">
                <img src={flowerImg} alt="Beautiful Flowers" className="asset-img" />
                <img src={giftImg} alt="Special Gift" className="asset-img" />
            </div>
        </div>
    )
}
