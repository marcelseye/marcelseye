import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, ArrowRight } from 'lucide-react'
import { useTypewriter } from '../hooks/useTypewriter'

const SERVICE_OPTIONS = ['Brand', 'Digital', 'Campaign', 'Other']

export function Hero() {
  const { displayed, done } = useTypewriter("we'd love to\nhear from you!")
  const [services, setServices] = useState<string[]>([])

  const toggleService = (service: string) => {
    setServices((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    )
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-black leading-[1.08] mb-8 select-none w-full whitespace-pre-wrap">
          {displayed}
          {!done && (
            <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />
          )}
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
          Whether you have questions, feedback, <br /> drop us a message and we'll get back to you
          as soon as possible.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h2 className="text-2xl font-medium tracking-tight mb-2">What sort of service?</h2>
        <p className="opacity-85 text-[#738273] mb-8">Select all that apply</p>

        <div className="flex flex-wrap gap-3 mb-4">
          {SERVICE_OPTIONS.map((service) => {
            const isActive = services.includes(service)
            return (
              <motion.button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                whileTap={{ scale: 0.96 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm sm:text-base font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5 transform'
                    : 'bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55'
                }`}
              >
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex items-center justify-center"
                    >
                      <Check size={16} strokeWidth={2.5} />
                    </motion.span>
                  )}
                </AnimatePresence>
                {service}
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {services.length === 0 ? (
            <motion.p
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="italic text-xs"
            >
              Please click to select services above.
            </motion.p>
          ) : (
            <motion.div
              key="banner"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FAFBF9] border border-[#F1F3F1] rounded-2xl px-5 py-4">
                <p className="text-sm text-[#1C2E1E]">
                  Ready to inquire about: {services.join(', ')}
                </p>
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-[#4D6D47] uppercase text-xs font-medium tracking-wide hover:opacity-70 transition-opacity"
                >
                  Let's Go
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  )
}
