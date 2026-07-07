import { motion } from 'framer-motion'

interface StarRatingProps {
  stars: 0 | 1 | 2 | 3
  size?: 'sm' | 'lg'
}

export function StarRating({ stars, size = 'lg' }: StarRatingProps) {
  const textSize = size === 'lg' ? 'text-5xl' : 'text-xl'
  return (
    <div className="flex justify-center gap-2">
      {[1, 2, 3].map((position) => (
        <motion.span
          key={position}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: position * 0.2 }}
          className={textSize}
        >
          {position <= stars ? '⭐' : '☆'}
        </motion.span>
      ))}
    </div>
  )
}
