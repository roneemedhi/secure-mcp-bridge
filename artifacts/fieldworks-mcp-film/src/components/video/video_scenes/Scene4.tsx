import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;
const SAFEGUARDS = [
  'TOOL ALLOWLIST',
  'INPUT VALIDATION',
  'READ-ONLY BOUNDARIES',
  'HASHED CLIENT TOKENS',
];

export function Scene4() {
  const [active, setActive] = useState(0);
  const [caption, setCaption] = useState(false);
  useSceneTimer([
    { time: 1050, callback: () => setActive(1) },
    { time: 1800, callback: () => setActive(2) },
    { time: 2550, callback: () => setActive(3) },
    { time: 3210, callback: () => setCaption(true) },
  ]);

  return (
    <motion.section
      className="fw-scene fw-sage fw-security-scene"
      initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
      exit={{ opacity: 0, rotateY: -7, scale: 0.96 }}
      transition={{ duration: 0.48, ease: EASE }}
    >
      <div className="fw-security-slab" />
      <div className="fw-kicker">SECURITY CONTROLS&nbsp; / &nbsp;BY DESIGN</div>
      <motion.h2 className="fw-headline fw-security-title" initial={{ opacity: 0, x: -18, skewX: -4 }} animate={{ opacity: 1, x: 0, skewX: 0 }} transition={{ duration: 0.56, delay: 0.3, ease: EASE }}>
        Part of<br />the path.
      </motion.h2>
      <div className="fw-security-slot">
        {SAFEGUARDS.map((item, index) => (
          <motion.div key={item} className="fw-security-item" initial={{ opacity: 0, y: 12 }} animate={{ opacity: active === index ? 1 : 0, y: active === index ? 0 : -12 }} transition={{ duration: 0.25, ease: EASE }}>
            <span className="fw-security-count">0{index + 1}</span>{item}
          </motion.div>
        ))}
      </div>
      <svg className="fw-security-shield" viewBox="0 0 340 360" fill="none" aria-hidden="true">
        <motion.path d="M170 12 306 67v94c0 91-58 151-136 187C92 312 34 252 34 161V67L170 12Z" className="fw-shield-outer" initial={{ pathLength: 0, rotate: -3 }} animate={{ pathLength: 1, rotate: 0 }} transition={{ duration: 1.1, delay: 0.36, ease: EASE }} />
        <motion.path d="M170 54 270 94v68c0 68-43 115-100 147-57-32-100-79-100-147V94l100-40Z" className="fw-shield-inner" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.82, delay: 0.76, ease: EASE }} />
        <motion.path d="M170 108v100M126 158h88" className="fw-shield-cross" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, delay: 1.32, ease: EASE }} />
        <motion.circle cx="170" cy="158" r="19" className="fw-shield-point" initial={{ scale: 0 }} animate={{ scale: active === 3 ? 1.5 : 1 }} transition={{ duration: 0.34, ease: EASE }} />
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <motion.path key={n} d="M170 16v18" className="fw-audit-tick" style={{ transformOrigin: '170px 180px', rotate: `${n * 12 - 30}deg` }} initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: active >= n / 2 ? 0.8 : 0.14, scaleY: 1 }} transition={{ duration: 0.3, delay: 0.6 + n * 0.22, ease: EASE }} />
        ))}
      </svg>
      <motion.p className="fw-security-caption" initial={{ opacity: 0, x: -12 }} animate={{ opacity: caption ? 1 : 0, x: caption ? 0 : -12 }} transition={{ duration: 0.36, ease: EASE }}>
        Approved operations. Traceable outcomes.
      </motion.p>
      <motion.div className="fw-security-bezel" initial={{ scale: 0.68, opacity: 0, rotate: -8 }} animate={{ scale: 1.04, opacity: 0.6, rotate: 0 }} transition={{ duration: 0.65, delay: 3.42, ease: EASE }} />
      <div className="fw-index">04 <span>/ 06</span></div>
    </motion.section>
  );
}
