import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene1() {
  return (
    <motion.section
      className="fw-scene fw-ink fw-grid"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.12, filter: 'blur(8px)' }}
      transition={{ duration: 0.46, ease: EASE }}
    >
      <div className="fw-grain" />
      <div className="fw-kicker fw-scene-one-kicker">FIELD NOTES&nbsp; / &nbsp;01</div>
      <motion.div
        className="fw-boundary fw-boundary-open"
        initial={{ scale: 0.74, rotate: -18, opacity: 0.2 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
      >
        <div className="fw-ring-inner" />
        <motion.div
          className="fw-ring-gate"
          initial={{ rotate: -30, scaleY: 0.18 }}
          animate={{ rotate: 0, scaleY: 1 }}
          transition={{ duration: 0.6, delay: 1.92, ease: EASE }}
        />
        <span className="fw-ring-label">CONTROLLED ACCESS</span>
      </motion.div>
      <div className="fw-request-trails" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            className={`fw-request-line fw-request-line-${index + 1}`}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 1, 0.72] }}
            transition={{ duration: 0.54, delay: 0.2 + index * 0.42, ease: EASE }}
          />
        ))}
      </div>
      <motion.h1
        className="fw-headline fw-one-title"
        initial={{ y: 22, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 290, damping: 22, delay: 0.38 }}
      >
        <motion.span
          className="fw-one-ai"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: [1, 1, 0], scale: [1, 1, 0.86] }}
          transition={{ duration: 1.28, delay: 0.16, times: [0, 0.68, 1], ease: EASE }}
        >AI</motion.span>
        <motion.span
          className="fw-one-context"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 1.05, ease: EASE }}
        >needs<br />context.</motion.span>
      </motion.h1>
      <motion.p
        className="fw-one-sub"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.38, delay: 1.85, ease: EASE }}
      >
        Not a blank check.
      </motion.p>
      <motion.div
        className="fw-one-outgoing"
        initial={{ scale: 1 }}
        animate={{ scale: 3.1, opacity: 0 }}
        transition={{ duration: 0.65, delay: 2.86, ease: [0.72, 0, 0.28, 1] }}
      />
      <div className="fw-index">01 <span>/ 06</span></div>
    </motion.section>
  );
}
