import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneTimer } from '@/lib/video';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene3() {
  const [headline, setHeadline] = useState(0);
  const [blocked, setBlocked] = useState(false);
  useSceneTimer([
    { time: 1480, callback: () => setHeadline(1) },
    { time: 2550, callback: () => setBlocked(true) },
  ]);

  return (
    <motion.section
      className="fw-scene fw-ink fw-protocol-scene"
      initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(7px)' }}
      transition={{ duration: 0.48, ease: EASE }}
    >
      <div className="fw-kicker">STREAMABLE HTTP&nbsp; / &nbsp;REQUEST PATH</div>
      <motion.h2
        key={headline}
        className="fw-headline fw-protocol-title"
        initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
        transition={{ duration: 0.38, ease: EASE }}
      >{headline === 0 ? 'One protocol.' : 'Explicit checks.'}</motion.h2>
      <div className="fw-protocol-rail">
        <motion.div className="fw-rail-fill" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3.0, delay: 0.38, ease: 'linear' }} />
        {['REQUEST', 'AUTH', 'POLICY', 'APPROVED TOOL'].map((name, index) => (
          <motion.div key={name} className={`fw-rail-stop fw-rail-stop-${index}`} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: [0.4, 1.18, 1], opacity: 1 }} transition={{ duration: 0.48, delay: 0.36 + index * 0.36, ease: EASE }}>
            <span className="fw-stop-core" />
            <span className="fw-stop-name">{name}</span>
          </motion.div>
        ))}
        <motion.div
          className={`fw-request-token${blocked ? ' fw-token-blocked' : ''}`}
          initial={{ left: '7%' }}
          animate={{ left: ['7%', '30%', '53%', '76%', '93%'], scale: [1, 1, 1, 1, 1.35], opacity: [1, 1, 1, 1, 0] }}
          transition={{ duration: 3.1, delay: 0.38, times: [0, 0.28, 0.55, 0.78, 1], ease: 'linear' }}
        />
      <motion.div
        className="fw-tool-shield"
        initial={{ scale: 0.35, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.54, delay: 3.08, ease: EASE }}
      >
        <svg viewBox="0 0 80 90" fill="none" aria-hidden="true">
          <path d="M40 4 74 17v25c0 24-15 39-34 50C21 81 6 66 6 42V17L40 4Z" />
        </svg>
      </motion.div>
      </div>
      <motion.p className="fw-protocol-sub" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 2.72, ease: EASE }}>
        Each call is authenticated, checked, and routed.
      </motion.p>
      <svg className="fw-protocol-orbit" viewBox="0 0 220 220" aria-hidden="true">
        <motion.path d="M110 4a106 106 0 1 1-75 31" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 9" initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1, rotate: 0 }} transition={{ duration: 2.4, delay: 0.7, ease: EASE }} />
      </svg>
      <div className="fw-index">03 <span>/ 06</span></div>
    </motion.section>
  );
}
