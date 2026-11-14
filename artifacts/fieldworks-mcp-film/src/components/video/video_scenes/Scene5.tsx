import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene5() {
  return (
    <motion.section
      className="fw-scene fw-ink fw-simulator-scene"
      initial={{ opacity: 0, rotateX: -5, scale: 0.96, clipPath: 'inset(0 100% 0 0)' }}
      animate={{ opacity: 1, rotateX: 0, scale: 1, clipPath: 'inset(0 0 0 0)' }}
      exit={{ opacity: 0, scale: 1.12, rotateY: 4 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="fw-kicker">A BROWSER-LOCAL SIMULATOR</div>
      <motion.h2 className="fw-headline fw-simulator-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.38, ease: EASE }}>
        Try the<br /><em>system.</em>
      </motion.h2>
      <motion.p className="fw-simulator-sub" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 1.25, ease: EASE }}>
        Sample tools.<br />Simulated results.
      </motion.p>
      <motion.p className="fw-simulator-disclaimer" initial={{ opacity: 0 }} animate={{ opacity: 0.78 }} transition={{ duration: 0.35, delay: 2.65 }}>
        Nothing here connects<br />to live services.
      </motion.p>
      <motion.div
        className="fw-console-frame"
        initial={{ opacity: 0, scale: 0.91, x: 34, filter: 'blur(6px)' }}
        animate={{ opacity: 1, scale: [1.02, 1.02, 1.08], x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 3.25, delay: 0.2, times: [0, 0.3, 1], ease: EASE }}
      >
        <div className="fw-console-topline">
          <span className="fw-console-dot" />
          <span>field.works&nbsp; / &nbsp;MCP</span>
          <span className="fw-console-local">SAMPLE ENVIRONMENT</span>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/console-demo.jpg`}
          alt="Supplied browser-local field.works simulator screenshot showing sample tool access and simulated results"
          className="fw-console-image"
          draggable="false"
        />
        <motion.div className="fw-console-bracket" initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: [0, 1, 0.75], scaleX: [0, 1, 1] }} transition={{ duration: 0.72, delay: 2.48, ease: EASE }} />
      </motion.div>
      <motion.div className="fw-console-fold" initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: [0.2, 1, 0.2], opacity: [0, 0.72, 0] }} transition={{ duration: 0.56, delay: 3.9, ease: EASE }} />
      <div className="fw-index">05 <span>/ 06</span></div>
    </motion.section>
  );
}
