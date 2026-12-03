import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

const INTERACTIVE = "a, button, input, textarea, [role='tab']";

export default function Cursor() {
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 170, damping: 20, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 170, damping: 20, mass: 0.6 });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest("[data-cursor]");
      setLabel(labelled?.getAttribute("data-cursor") || "");
      setHover(!!(labelled || target?.closest(INTERACTIVE)));
    };
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", press);
    window.addEventListener("mouseup", release);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", press);
      window.removeEventListener("mouseup", release);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  const size = label ? 92 : hover ? 60 : 34;

  return (
    <div aria-hidden="true" className="hidden [@media(pointer:fine)]:block">
      {/* ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        className="pointer-events-none fixed left-0 top-0 z-[150]"
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            scale: down ? 0.85 : 1,
            backgroundColor: label ? "rgba(156,195,230,1)" : hover ? "rgba(156,195,230,0.12)" : "rgba(156,195,230,0)",
            borderColor: label ? "rgba(156,195,230,1)" : "rgba(238,241,244,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[1px]"
        >
          <AnimatePresence>
            {label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.18em] text-paper"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* dot */}
      <motion.div
        style={{ x, y }}
        animate={{ opacity: visible && !label ? 1 : 0, scale: hover ? 0 : 1 }}
        className="pointer-events-none fixed left-0 top-0 z-[151] mix-blend-difference"
      >
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
    </div>
  );
}
