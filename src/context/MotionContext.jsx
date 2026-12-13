import { createContext, useContext, useEffect, useState } from 'react';

const MotionCtx = createContext({ motionOn: true, setMotionOn: () => {} });

/** Global "Motion on / off" switch. Defaults to off if the OS asks for reduced motion. */
export function MotionProvider({ children }) {
  const [motionOn, setMotionOn] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', !motionOn);
  }, [motionOn]);
  return <MotionCtx.Provider value={{ motionOn, setMotionOn }}>{children}</MotionCtx.Provider>;
}
export const useMotionPref = () => useContext(MotionCtx);
