import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { EASE_MODAL } from '../lib/motion';
import { toggleTheme, useThemeValue } from '../lib/hooks';

export default function ThemeSwitch() {
  const isDark = useThemeValue() === 'dark';
  /* icona mostrata = destinazione del click (opposto del tema attuale):
     in light → luna (passa al dark), in dark → sole (passa al light) */
  const Icon = isDark ? Sun : Moon;

  return (
    <motion.button
      className="tsw"
      onClick={toggleTheme}
      initial={{ opacity: 0, transform: 'translateY(24px) scale(1)' }}
      animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
      whileHover={{ transform: 'translateY(0px) scale(1.04)', transition: { duration: 0.15 } }}
      whileTap={{ transform: 'translateY(0px) scale(0.96)', transition: { duration: 0.1 } }}
      aria-label={isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          className="tsw__ic"
          initial={{ opacity: 0, transform: 'rotate(-60deg) scale(0.6)' }}
          animate={{ opacity: 1, transform: 'rotate(0deg) scale(1)' }}
          exit={{ opacity: 0, transform: 'rotate(60deg) scale(0.6)' }}
          transition={{ duration: 0.28, ease: EASE_MODAL }}
        >
          <Icon size={18} strokeWidth={1.9} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
