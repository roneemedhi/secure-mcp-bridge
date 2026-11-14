import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene2() {
  return (
    <motion.section
      className="fw-scene fw-paper fw-route-scene"
      initial={{ clipPath: 'inset(0 0 0 100%)', opacity: 1 }}
      animate={{ clipPath: 'inset(0 0 0 0%)', opacity: 1 }}
      exit={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.2, scale: 0.96 }}
      transition={{ duration: 0.52, ease: EASE }}
    >
      <div className="fw-paper-grid" />
      <div className="fw-kicker">MCP CONTROL PLANE</div>
      <motion.h2
        className="fw-headline fw-route-title"
        initial={{ opacity: 0, y: 20, clipPath: 'inset(100% 0 0 0)' }}
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 0.58, delay: 0.3, ease: EASE }}
      >Context.</motion.h2>
      <motion.p
        className="fw-route-sub"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 1.65, ease: EASE }}
      >Not unrestricted reach.</motion.p>
      <svg className="fw-route-svg" viewBox="0 0 1000 562" fill="none" aria-hidden="true">
        <motion.path d="M175 330H470M530 330H740V225H880M740 330V430H880" className="fw-route-line" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.72, ease: EASE }} />
        <motion.path d="M472 272V388" className="fw-gate-line" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.42, delay: 1.5, ease: EASE }} />
        <motion.circle cx="470" cy="330" r="34" className="fw-gate-halo" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: [0.4, 1.18, 1], opacity: [0, 1, 0.82] }} transition={{ duration: 0.8, delay: 1.5, ease: EASE }} />
        <motion.circle cx="175" cy="330" r="48" className="fw-agent-disc" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.65, delay: 0.18, ease: EASE }} />
        <motion.circle cx="880" cy="225" r="21" className="fw-source-disc" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.42, delay: 2.05, ease: EASE }} />
        <motion.circle cx="880" cy="430" r="21" className="fw-source-disc" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.42, delay: 2.52, ease: EASE }} />
        <motion.path d="M745 330H955" className="fw-denied-line" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: [0, 1, 1], opacity: [0, 0.65, 0] }} transition={{ duration: 0.72, delay: 2.9, ease: EASE }} />
        <motion.path d="M950 315L970 345M970 315L950 345" className="fw-denied-cross" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.7, delay: 3, ease: EASE }} />
      </svg>
      <div className="fw-route-label fw-agent-label">AGENT</div>
      <div className="fw-route-label fw-gate-label">POLICY GATE</div>
      <div className="fw-route-label fw-postgres-label">POSTGRES<br /><span>READ-ONLY</span></div>
      <div className="fw-route-label fw-github-label">PUBLIC GITHUB</div>
      <div className="fw-route-label fw-denied-label">UNAPPROVED</div>
      <motion.div
        className="fw-route-carrier"
        initial={{ left: '17.5%', top: '58.7%', opacity: 0 }}
        animate={{ left: ['17.5%', '47%', '88%', '88%'], top: ['58.7%', '58.7%', '40%', '77%'], opacity: [0, 1, 1, 0.7] }}
        transition={{ duration: 3.1, delay: 0.7, times: [0, 0.34, 0.69, 1], ease: 'linear' }}
      />
      <div className="fw-index">02 <span>/ 06</span></div>
    </motion.section>
  );
}
