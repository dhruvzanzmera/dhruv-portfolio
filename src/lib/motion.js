// shared easing curves + a tiny store for the Lenis instance so any component can pause scrolling
export const easeExpo = [0.16, 1, 0.3, 1];
export const easeInOut = [0.76, 0, 0.24, 1];

let lenis = null;
export const setLenis = (instance) => {
  lenis = instance;
};
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
export const scrollToTop = () => {
  if (!lenis) return false;
  lenis.scrollTo(0);
  return true;
};

export const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};
