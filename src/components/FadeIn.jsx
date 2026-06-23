import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../lib/motion'

export default function FadeIn({
  children,
  className = '',
  delay = 0,
  as = 'div',
}) {
  const shouldReduceMotion = useReducedMotion()
  const Component = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as === 'div' ? 'div' : as
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <Component
      className={className}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      whileInView="visible"
      viewport={viewportOnce}
      custom={delay}
    >
      {children}
    </Component>
  )
}
