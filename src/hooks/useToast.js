import { useState, useCallback } from 'react';
/** Tiny toast state: const [msg, show] = useToast(); */
export function useToast(ms = 2500) {
  const [msg, setMsg] = useState(null);
  const show = useCallback((m) => { setMsg(m); setTimeout(() => setMsg(null), ms); }, [ms]);
  return [msg, show];
}
