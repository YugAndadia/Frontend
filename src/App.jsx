import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Gift, Edit2, Share2, ArrowRight, RotateCcw } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('My Love');
  const [isEditingName, setIsEditingName] = useState(false);

  // Promises state
  const [revealedPromises, setRevealedPromises] = useState([false, false, false, false]);

  // Gifts state
  const [openedGifts, setOpenedGifts] = useState([]);
  const [activeGift, setActiveGift] = useState(null);

  // Treat Selection State
  const [selectedTreat, setSelectedTreat] = useState(null);

  // Dodging No Button State
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 });

  const promises = [
    "I promise to listen to you more patiently 💖",
    "I promise to respect your feelings always 🌸",
    "I promise to make you smile even on bad days ✨",
    "I promise to love you a little more every day 💗"
  ];

  const treats = [
    { id: 'pizza', name: 'Heart Pizza 🍕', emoji: '🍕', desc: 'Cheesy & made with love' },
    { id: 'pasta', name: 'Gourmet Pasta 🍝', emoji: '🍝', desc: 'Warm, cozy & delicious' },
    { id: 'chocolates', name: 'Heart Chocolates 🍫', emoji: '🍫', desc: 'Sweet treats for my sweet' },
    { id: 'pancakes', name: 'Pancakes & Waffles 🥞', emoji: '🥞', desc: 'Fluffy delight date' }
  ];

  // Confetti helper
  const launchConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF4D6D', '#FF85A2', '#B59EFF', '#FFD1DC']
    });
  };

  // Runaway No Button Dodge Logic
  const handleNoDodge = (e) => {
    e.preventDefault();
    const newCount = dodgeCount + 1;
    setDodgeCount(newCount);

    if (newCount > 7) {
      // Auto convert to Yes on 8th attempt
      launchConfetti();
      setStep(2);
      return;
    }

    const randomX = (Math.random() - 0.5) * 220;
    const randomY = (Math.random() - 0.5) * 180;
    setNoPos({ x: randomX, y: randomY });

    const messages = [
      "Nice try! 😜",
      "You can't say no! 🙈",
      "Catch me! 💖",
      "Nope! 🏃‍♂️💨",
      "Almost! ✨",
      "Just say Yes! 🥰"
    ];

    const clientX = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth / 2);
    const clientY = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight / 2);

    setTooltip({
      show: true,
      text: messages[Math.floor(Math.random() * messages.length)],
      x: clientX,
      y: clientY - 30
    });

    setTimeout(() => {
      setTooltip({ show: false, text: '', x: 0, y: 0 });
    }, 800);
  };

  const handlePromiseTap = (index) => {
    const updated = [...revealedPromises];
    updated[index] = true;
    setRevealedPromises(updated);
  };

  const handleGiftClick = (giftId) => {
    if (!openedGifts.includes(giftId)) {
      setOpenedGifts([...openedGifts, giftId]);
    }
    setActiveGift(giftId);
    launchConfetti();
  };

  const handleTreatSelect = (treat) => {
    setSelectedTreat(treat);
    launchConfetti();
    setStep(9);
  };

  return (
    <div className="app-viewport">
      {/* Playful Floating Tooltip */}
      {tooltip.show && (
        <div
          style={{
            position: 'fixed',
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
            transform: 'translateX(-50%)',
            background: '#FF4D6D',
            color: '#FFF',
            padding: '5px 14px',
            borderRadius: '12px',
            fontSize: '0.82rem',
            fontWeight: 'bold',
            pointerEvents: 'none',
            zIndex: 9999,
            boxShadow: '0 4px 14px rgba(255,77,109,0.4)',
            animation: 'floatFadeUp 0.8s ease forwards'
          }}
        >
          {tooltip.text}
        </div>
      )}

      {/* Main Apology Step Card */}
      <div className="apology-card">

        {/* Editable Partner Name */}
        <div className="name-tag-wrapper">
          <span>For:</span>
          {isEditingName ? (
            <input
              type="text"
              className="name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setIsEditingName(false)}
              autoFocus
            />
          ) : (
            <span style={{ cursor: 'pointer' }} onClick={() => setIsEditingName(true)}>
              {name} <Edit2 size={12} style={{ opacity: 0.6 }} />
            </span>
          )}
        </div>

        {/* ================= STEP 1: INITIAL ASK ================= */}
        {step === 1 && (
          <div>
            <div className="mascot-container">
              {/* Cute Chibi Cat Illustration SVG */}
              <svg viewBox="0 0 200 200" width="140" height="140">
                <ellipse cx="100" cy="180" rx="55" ry="10" fill="#FFCCD5" opacity="0.6" />
                <circle cx="100" cy="115" r="45" fill="#FFF0F5" stroke="#FF85A2" strokeWidth="4" />
                <path d="M60,90 L42,45 L82,70 Z" fill="#FFF0F5" stroke="#FF85A2" strokeWidth="4" />
                <path d="M62,85 L48,52 L78,70 Z" fill="#FFCCD5" />
                <path d="M140,90 L158,45 L118,70 Z" fill="#FFF0F5" stroke="#FF85A2" strokeWidth="4" />
                <path d="M138,85 L152,52 L122,70 Z" fill="#FFCCD5" />
                <ellipse cx="80" cy="110" rx="5" ry="7" fill="#3A2E39" />
                <ellipse cx="120" cy="110" rx="5" ry="7" fill="#3A2E39" />
                <circle cx="78" cy="108" r="2" fill="#FFF" />
                <circle cx="118" cy="108" r="2" fill="#FFF" />
                <ellipse cx="72" cy="122" rx="6" ry="4" fill="#FF85A2" opacity="0.7" />
                <ellipse cx="128" cy="122" rx="6" ry="4" fill="#FF85A2" opacity="0.7" />
                <path d="M96,122 Q100,126 104,122" fill="none" stroke="#3A2E39" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M100,128 C90,115 70,128 82,144 L100,160 L118,144 C130,128 110,115 100,128 Z" fill="#FF4D6D" />
              </svg>
            </div>

            <h1 className="card-title">There's something for you, {name} 💕</h1>
            <p className="card-subtitle">Will you see it?</p>

            <div className="btn-group">
              <button
                className="pink-btn"
                onClick={() => {
                  launchConfetti();
                  setStep(2);
                }}
              >
                Yes 💕
              </button>

              <button
                className="white-btn"
                onMouseEnter={handleNoDodge}
                onTouchStart={handleNoDodge}
                onClick={handleNoDodge}
                style={{
                  position: 'relative',
                  transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                  transition: 'transform 0.2s ease-out'
                }}
              >
                No 😭
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: SINCERE APOLOGY CARD ================= */}
        {step === 2 && (
          <div>
            <div className="mascot-container">
              {/* Cute Bear Hug Illustration */}
              <svg viewBox="0 0 200 200" width="130" height="130">
                <circle cx="85" cy="110" r="38" fill="#F4A261" />
                <circle cx="115" cy="110" r="38" fill="#E76F51" />
                <circle cx="65" cy="80" r="14" fill="#F4A261" />
                <circle cx="135" cy="80" r="14" fill="#E76F51" />
                <ellipse cx="80" cy="108" rx="4" ry="6" fill="#3A2E39" />
                <ellipse cx="120" cy="108" rx="4" ry="6" fill="#3A2E39" />
                <path d="M92,118 Q100,126 108,118" fill="none" stroke="#3A2E39" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M100,85 C90,75 75,85 85,98 L100,110 L115,98 C125,85 110,75 100,85 Z" fill="#FF4D6D" />
              </svg>
            </div>

            <h2 className="card-title">I'm really sorry.. 🥺</h2>

            <div className="apology-lines-container">
              {/* <p className="apology-line" style={{ '--delay': '0.1s' }}>
                
              </p>
              <p className="apology-line" style={{ '--delay': '0.4s' }}>
                
              </p> */}
              <p className="apology-line" style={{ '--delay': '0.7s' }}>
                You mean a lot to me.. more than I show sometimes 🥺
              </p>
              <p className="apology-line" style={{ '--delay': '1.0s' }}>
                And I hate seeing you upset...😔
              </p>
            </div>

            <button className="pink-btn" onClick={() => setStep(6)}>
              <span>Next 💕</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        


        {/* ================= STEP 6: MY PROMISES ================= */}
        {step === 6 && (
          <div>
            <h2 className="card-title">My Promises to You, {name} 🌸</h2>
            <p className="card-subtitle" style={{ marginBottom: '12px' }}>
              Tap each promise to reveal my heart ✨
            </p>

            <div className="promises-grid">
              {promises.map((text, idx) => (
                <div
                  key={idx}
                  className={`promise-card ${revealedPromises[idx] ? 'revealed' : ''}`}
                  onClick={() => handlePromiseTap(idx)}
                >
                  {revealedPromises[idx] ? (
                    <span>{text}</span>
                  ) : (
                    <span>Tap to reveal 🌸</span>
                  )}
                </div>
              ))}
            </div>

            <button
              className="pink-btn"
              onClick={() => {
                launchConfetti();
                setStep(7);
              }}
            >
              <span>More surprise 🎁</span>
              <Gift size={18} />
            </button>
          </div>
        )}

        {/* ================= STEP 7: GIFTS HUB ================= */}
        {step === 7 && !activeGift && (
          <div>
            <h2 className="card-title">I have something for you, {name} 💕</h2>
            <p className="card-subtitle">Tap each gift to open it 🎁</p>

            <div className="gifts-grid">
              <div
                className={`gift-box ${openedGifts.includes(1) ? 'opened' : ''}`}
                onClick={() => handleGiftClick(1)}
              >
                <div className="gift-icon">💐</div>
                <span className="gift-label">{openedGifts.includes(1) ? 'Claimed' : 'Gift 1'}</span>
              </div>

              <div
                className={`gift-box ${openedGifts.includes(2) ? 'opened' : ''}`}
                onClick={() => handleGiftClick(2)}
              >
                <div className="gift-icon">❤️</div>
                <span className="gift-label">{openedGifts.includes(2) ? 'Claimed' : 'Gift 2'}</span>
              </div>

              <div
                className={`gift-box ${openedGifts.includes(3) ? 'opened' : ''}`}
                onClick={() => handleGiftClick(3)}
              >
                <div className="gift-icon">🍕</div>
                <span className="gift-label">{openedGifts.includes(3) ? 'Claimed' : 'Gift 3'}</span>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 8: OPENED GIFT MODALS ================= */}
        {step === 7 && activeGift === 1 && (
          <div>
            <div className="mascot-container">
              <div style={{ fontSize: '4.5rem' }}>💐🌸</div>
            </div>

            <h2 className="card-title">These flowers are for you, {name} 🌸</h2>
            <p className="card-subtitle" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              Just a small way of saying I'm really sorry. You deserve all the beautiful things in the world ✨
            </p>

            <button
              className="pink-btn"
              onClick={() => setActiveGift(null)}
            >
              <span>Claim another gift 🎁</span>
            </button>
          </div>
        )}

        {step === 7 && activeGift === 2 && (
          <div>
            {/* Big Animated Heart Pattern */}
            <div className="big-heart-graphic">
              {'💖💖💖💖💖💖💖💖💖💖💖💖💖💖💖'.split('').map((h, i) => (
                <span key={i} className="heart-dot">{h}</span>
              ))}
            </div>

            <h2 className="card-title">Every heartbeat reminds me of you {name} ❤️</h2>
            <p className="card-subtitle" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              This heart... it's all yours, {name}. My feelings for you will never change.
            </p>

            <button
              className="pink-btn"
              onClick={() => setActiveGift(null)}
            >
              <span>Claim another gift 🎁</span>
            </button>
          </div>
        )}

        {step === 7 && activeGift === 3 && (
          <div>
            <h2 className="card-title">Choose your treat for our next date 🍕</h2>
            <p className="card-subtitle">Pick something you love... it's my treat for you 💖</p>

            <div className="treats-grid">
              {treats.map((treat) => (
                <div
                  key={treat.id}
                  className="treat-item"
                  onClick={() => handleTreatSelect(treat)}
                >
                  <span className="treat-emoji">{treat.emoji}</span>
                  <span className="treat-name">{treat.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= STEP 9: FINAL DATE VOUCHER ================= */}
        {step === 9 && selectedTreat && (
          <div>
            <div className="mascot-container">
              <span style={{ fontSize: '5rem' }}>{selectedTreat.emoji}</span>
            </div>

            <h2 className="card-title">Your choice is perfect, {name} 💕</h2>
            <p className="card-subtitle" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
              I already can't wait for our next date. Be ready, it's going to be special ✨
            </p>

            <div className="btn-group" style={{ flexDirection: 'column', gap: '10px' }}>
              <button
                className="pink-btn"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `Date with ${name}!`,
                      text: `I chose ${selectedTreat.name} for our date! I forgive you ❤️`
                    }).catch(() => { });
                  } else {
                    navigator.clipboard?.writeText(`I chose ${selectedTreat.name} for our date! I forgive you ❤️`);
                    alert('Message copied to clipboard! Share it on WhatsApp 💕');
                  }
                }}
              >
                <Share2 size={16} />
                <span>Share with your partner 💕</span>
              </button>

              <button
                className="white-btn"
                onClick={() => {
                  setStep(1);
                  setActiveGift(null);
                  setOpenedGifts([]);
                  setSelectedTreat(null);
                }}
                style={{ width: '100%' }}
              >
                <RotateCcw size={16} />
                <span>Start Over ✨</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
