import { AnimatePresence, motion } from 'framer-motion'

interface FeedbackBannerProps {
  visible: boolean
  message: string
}

export function FeedbackBanner({ visible, message }: FeedbackBannerProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          className="rounded-full bg-red-500 px-6 py-2 text-center font-bold text-white shadow-lg"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
