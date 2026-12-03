import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { wrap } from "../lib/motion";
import { profile } from "../data/content";

const items = ["Thoughtful digital experiences", "Full-stack development", profile.name, "Product-minded engineering"];

// a row that drifts on its own and speeds up / flips direction with scroll velocity
function VelocityRow({ baseVelocity, className, textClass, starClass }) {
  const reduced = useReducedMotion();
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { margin: "100px 0px" });
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced || !inView) return; // no per-frame work while off screen
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    const moveBy = direction.current * baseVelocity * (delta / 1000) * (1 + Math.abs(f));
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div ref={rowRef} className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div style={{ x }} className="flex w-max will-change-transform" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((item) => (
              <span
                key={item}
                className={`flex items-center font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl ${textClass}`}
              >
                <span className="px-6 lg:px-10">{item}</span>
                <span className={`font-serif text-[1.1em] italic ${starClass}`}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section aria-label={`Profile: ${items.join(", ")}`} className="relative overflow-hidden py-16 md:py-24">
      <div className="-rotate-2 scale-105">
        <VelocityRow baseVelocity={-3} className="bg-accent py-5 md:py-7" textClass="text-paper" starClass="text-paper/40" />
      </div>
      <div className="-mt-3 rotate-1 scale-105">
        <VelocityRow
          baseVelocity={3}
          className="border-y border-line bg-paper/90 py-5 backdrop-blur md:py-7"
          textClass="text-outline"
          starClass="text-accent"
        />
      </div>
    </section>
  );
}
