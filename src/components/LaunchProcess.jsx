import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ClipboardList, Code2, Lightbulb, Palette, Rocket } from "lucide-react";
import "./LaunchProcess.css";

const steps = [
  {
    title: "Talk",
    icon: Lightbulb,
    text: "We learn about your business, goals, audience, preferences and requirements.",
  },
  {
    title: "Plan",
    icon: ClipboardList,
    text: "We agree the structure, features, content, timeline and project scope.",
  },
  {
    title: "Design",
    icon: Palette,
    text: "We create a clear, attractive design that matches your brand.",
  },
  {
    title: "Build",
    icon: Code2,
    text: "We develop the website, add the features you need and test it across devices.",
  },
  {
    title: "Publish",
    icon: Rocket,
    text: "We finalise the project, connect your domain, go live and hand it over.",
  },
];

// Seconds the rocket takes to travel from one step to the next
const STEP = 0.6;

function LaunchProcess() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const still = useReducedMotion();
  const play = inView || still;

  // Animation timing, switched off for visitors who prefer reduced motion
  const timing = (delay, duration = 0.5) =>
    still ? { duration: 0 } : { delay, duration };

  const travel = still
    ? { duration: 0 }
    : { duration: STEP * (steps.length - 1), ease: "linear" };

  return (
    <div className="launch" ref={ref}>
      <div className="launch-track" aria-hidden="true">
        <div className="launch-line">
          <motion.i
            initial={{ scaleX: 0 }}
            animate={{ scaleX: play ? 1 : 0 }}
            transition={travel}
          />
          <motion.span
            className="launch-rocket"
            initial={{ left: "0%" }}
            animate={{ left: play ? "100%" : "0%" }}
            transition={travel}
          >
            <Rocket size={26} />
          </motion.span>
        </div>

        {steps.map(({ title, icon: Icon }, index) => (
          <div className="launch-stop" key={title}>
            <motion.div
              className="launch-node"
              initial={{ scale: 0.6, opacity: 0.35 }}
              animate={play ? { scale: 1, opacity: 1 } : {}}
              transition={timing(index * STEP, 0.35)}
            >
              <Icon size={20} />
            </motion.div>
          </div>
        ))}
      </div>

      <div className="process-grid">
        {steps.map((item, index) => (
          <motion.div
            className="process-card-wrap"
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={play ? { opacity: 1, y: 0 } : {}}
            transition={timing(index * STEP)}
          >
            <div className="process-card">
              <motion.i
                className="process-progress"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: play ? 1 : 0 }}
                transition={timing(index * STEP + 0.2, STEP)}
              />
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default LaunchProcess;
