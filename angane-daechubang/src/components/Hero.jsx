import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #fdf8f3 0%, #f5e6d3 50%, #eedfc8 100%)',
      }}
    >
      {/* 배경 장식 원 */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#8b1a1a]/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-[#c4783a]/8 blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#8b1a1a] font-medium tracking-widest text-sm mb-4"
      >
          국내산 대추로 만든
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[#3d2b1f] font-bold leading-tight mb-2"
          style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)' }}
        >
          안가네 대추빵
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#8b1a1a]/80 tracking-widest text-base mb-10"
        >
          세종점
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#6b4c3b] text-lg leading-relaxed mb-10"
        >
          정성스럽게 구워낸 대추빵 한 입에<br />
          따뜻한 고향의 맛을 느껴보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="px-8 py-3.5 bg-[#8b1a1a] text-white rounded-full font-medium hover:bg-[#6d1414] transition-colors shadow-lg"
          >
            메뉴 보기
          </a>
          <a
            href="#location"
            className="px-8 py-3.5 border-2 border-[#8b1a1a] text-[#8b1a1a] rounded-full font-medium hover:bg-[#8b1a1a]/10 transition-colors"
          >
            오시는 길
          </a>
        </motion.div>
      </div>

      {/* 스크롤 유도 화살표 */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#8b1a1a]/50"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
