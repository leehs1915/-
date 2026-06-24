import { motion } from 'framer-motion'

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#8b1a1a] tracking-widest text-sm font-medium mb-2">MENU</p>
          <h2 className="text-[#3d2b1f] text-4xl font-bold mb-4">메뉴 소개</h2>
          <div className="w-12 h-1 bg-[#8b1a1a] mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#fdf8f3] rounded-3xl overflow-hidden shadow-xl max-w-2xl mx-auto"
        >
          {/* 메뉴 이미지 영역 */}
          <div
            className="w-full h-72 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #eedfc8, #d4a96a)' }}
          >
            <div className="text-center">
              <div className="text-8xl mb-3">🍞</div>
              <p className="text-[#6b4c3b]/60 text-sm">사진 준비 중</p>
            </div>
          </div>

          {/* 메뉴 정보 */}
          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-[#3d2b1f] text-2xl font-bold mb-1">대추빵</h3>
                <p className="text-[#8b1a1a] text-sm font-medium tracking-wide">시그니처 메뉴</p>
              </div>
              <span className="text-[#8b1a1a] text-2xl font-bold">가격 문의</span>
            </div>

            <p className="text-[#6b4c3b] leading-relaxed mb-6">
              국내산 대추를 듬뿍 넣어 정성껏 구워낸 안가네의 시그니처 대추빵입니다.
              달콤하고 쫄깃한 식감과 대추의 은은한 향이 어우러져,
              한 번 맛보면 잊을 수 없는 특별한 맛을 선사합니다.
            </p>

            <div className="flex flex-wrap gap-2">
              {['국내산 대추', '방부제 무첨가', '당일 생산'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[#8b1a1a]/10 text-[#8b1a1a] text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-[#6b4c3b]/60 text-sm mt-8"
        >
          * 모든 제품은 당일 생산되며, 재고가 소진되면 판매가 종료됩니다.
        </motion.p>
      </div>
    </section>
  )
}
