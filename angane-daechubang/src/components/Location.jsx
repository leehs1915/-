import { motion } from 'framer-motion'

const info = [
  { icon: '📍', label: '주소', value: '세종특별자치시 보듬4로 9, 1층 123호' },
  { icon: '📞', label: '전화', value: '010-1234-5678' },
  { icon: '🕐', label: '영업시간', value: '매일 10:00 – 19:00\n(재고 소진 시 조기 마감)' },
]

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#8b1a1a] tracking-widest text-sm font-medium mb-2">LOCATION</p>
          <h2 className="text-[#3d2b1f] text-4xl font-bold mb-4">오시는 길</h2>
          <div className="w-12 h-1 bg-[#8b1a1a] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* 지도 영역 */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden shadow-lg h-72 bg-[#e8d5c0] flex items-center justify-center"
          >
            <div className="text-center text-[#6b4c3b]">
              <div className="text-5xl mb-3">🗺️</div>
              <p className="text-sm font-medium">지도 준비 중</p>
              <p className="text-xs mt-1 text-[#6b4c3b]/60">주소 확정 후 카카오맵 연동 예정</p>
            </div>
          </motion.div>

          {/* 정보 */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            {info.map((item) => (
              <div key={item.label} className="flex gap-4 items-start bg-[#fdf8f3] rounded-xl p-5">
                <span className="text-2xl mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-[#8b1a1a] text-xs font-medium tracking-wide mb-1">{item.label}</p>
                  <p className="text-[#3d2b1f] font-medium leading-relaxed whitespace-pre-line">{item.value}</p>
                </div>
              </div>
            ))}

            <a
              href="https://map.kakao.com/link/search/세종특별자치시 보듬4로 9"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full py-3.5 bg-[#FEE500] text-[#3C1E1E] rounded-xl font-bold text-sm text-center hover:bg-[#fdd800] transition-colors shadow-sm"
            >
              카카오맵으로 길찾기
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
