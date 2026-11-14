import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene6() {
  return (
    <motion.section
      className="fw-scene fw-paper fw-finale"
      initial={{ opacity: 0, rotateY: 4, scale: 0.96 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="fw-paper-grid" />
      <motion.div className="fw-final-disc" initial={{ scale: 0.58, rotate: 22 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.82, delay: 0.06, ease: EASE }} />
      <motion.div className="fw-final-ring" initial={{ scale: 0.82, rotate: -35, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: 0.82, delay: 0.22, ease: EASE }} />
      <div className="fw-final-words" aria-hidden="true">
        {['CONTEXT', 'BOUNDARIES', 'TRACEABILITY'].map((word, index) => (
          <motion.span key={word} initial={{ opacity: 0, scale: 1.35, y: index * 3 }} animate={{ opacity: [0, 1, 0], scale: [1.28, 1, 0.5], y: [18, 0, -24] }} transition={{ duration: 0.72, delay: 0.18 + index * 0.37, times: [0, 0.45, 1], ease: EASE }}>
            {word}
          </motion.span>
        ))}
      </div>
      <div className="fw-final-lockup">
        <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.22, ease: EASE }}>field.works</motion.h2>
        <motion.div className="fw-final-product" initial={{ opacity: 0, scaleX: 0.82 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 0.42, delay: 1.82, ease: EASE }}>MCP CONTROL PLANE</motion.div>
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 2.36, ease: EASE }}>A controlled data layer for AI agents.</motion.p>
      </div>
      <motion.div className="fw-loop-carrier" initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1, 3.2], opacity: [0, 1, 0] }} transition={{ duration: 0.35, delay: 3.42, ease: EASE }} />
      <div className="fw-index">06 <span>/ 06</span></div>
    </motion.section>
  );
}
