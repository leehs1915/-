import { motion } from 'framer-motion'

const PHONE = '044-860-0404'
const HOURS = '매일 10:00 – 19:00'

const PRICE_LIST = [
  { unit: '1개', price: '2,500원' },
  { unit: '4개', price: '10,000원' },
  { unit: '선물박스 소 (6개)', price: '15,000원' },
  { unit: '선물박스 대 (12개)', price: '29,000원' },
]

const notices = [
  '모든 제품은 당일 생산되며, 재고 소진 시 판매가 종료됩니다.',
  '택배는 15,000원 이상 주문 시 가능하며, 전화로 수량 및 배송 일정을 확인 후 발송됩니다.',
  '냉동 보관 시 최대 2주, 냉장 보관 시 3~4일 이내 드시길 권장합니다.',
  '방부제를 사용하지 않아 빠른 소비를 권장합니다.',
]

export default function Order() {
  return (
    <section id="order" className="py-24 px-6 bg-[#fdf8f3]">
      <div className="max-w-4xl mx-auto">

        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#8b1a1a] tracking-widest text-sm font-medium mb-2">ORDER</p>
          <h2 className="text-[#3d2b1f] text-4xl font-bold mb-4">구매하기</h2>
          <div className="w-12 h-1 bg-[#8b1a1a] mx-auto rounded-full" />
        </motion.div>

        {/* 상품 카드 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl overflow-hidden shadow-xl mb-10"
        >
          <div className="md:flex">
            {/* 이미지 */}
            <div className="md:w-1/2 h-72 md:h-auto overflow-hidden bg-[#eedfc8] relative">
              <img
                src="https://www.menutong.com/data/file/sangto/2040034937_uNT7Q4JY_2c041bbecb9cff09120fd309d83174d5713a07d3.jpg"
                alt="안가네 대추빵"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div
                className="w-full h-full items-center justify-center text-9xl hidden"
                style={{ background: 'linear-gradient(135deg, #eedfc8, #d4a96a)' }}
              >
                🍞
              </div>
            </div>

            {/* 상품 정보 */}
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <p className="text-[#8b1a1a] text-xs font-semibold tracking-widest mb-2 uppercase">Signature</p>
              <h3 className="text-[#3d2b1f] text-3xl font-bold mb-4">대추빵</h3>

              <p className="text-[#6b4c3b] leading-relaxed text-sm mb-5">
                설탕없이 순수 대추로 정성껏 만들어진 안가네 대추빵 입니다.
              </p>

              {/* 가격표 */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {PRICE_LIST.map(({ unit, price }) => (
                  <div key={unit} className="bg-[#fdf8f3] rounded-xl p-3 border border-[#e8d5c0]">
                    <p className="text-[#6b4c3b] text-xs mb-0.5">{unit}</p>
                    <p className="text-[#8b1a1a] text-base font-bold">{price}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {['국내산 대추', '방부제 무첨가', '당일 생산'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#8b1a1a]/10 text-[#8b1a1a] text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={`tel:${PHONE.replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-[#8b1a1a] hover:bg-[#6d1515] text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                전화로 주문하기
              </a>
            </div>
          </div>
        </motion.div>

        {/* 주문 방법 카드 */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* 전화 주문 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-8 shadow-md border border-[#e8d5c0]"
          >
            <div className="w-12 h-12 bg-[#8b1a1a]/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#8b1a1a]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <h4 className="text-[#3d2b1f] text-lg font-bold mb-1">전화 주문</h4>
            <p className="text-[#6b4c3b] text-sm mb-4">전화로 수량과 픽업 일정을 말씀해주세요.</p>
            <a
              href={`tel:${PHONE.replace(/-/g, '')}`}
              className="block text-[#8b1a1a] text-2xl font-bold tracking-wide hover:text-[#6d1515] transition-colors"
            >
              {PHONE}
            </a>
            <p className="text-[#6b4c3b]/70 text-xs mt-2">운영시간 · {HOURS}</p>
          </motion.div>

          {/* 택배 배송 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl p-8 shadow-md border border-[#e8d5c0]"
          >
            <div className="w-12 h-12 bg-[#8b1a1a]/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#8b1a1a]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </div>
            <h4 className="text-[#3d2b1f] text-lg font-bold mb-1">택배 배송</h4>
            <p className="text-[#6b4c3b] text-sm mb-4">전국 어디서나 받아보실 수 있습니다.</p>
            <ul className="space-y-2">
              {[
                '전화 주문 후 배송 일정 협의',
                '냉동 포장으로 안전하게 발송',
                '배송비 별도 (지역별 상이)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#6b4c3b]">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-[#8b1a1a] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* 구매 안내 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-[#3d2b1f]/5 border border-[#3d2b1f]/10 rounded-2xl p-6"
        >
          <h5 className="text-[#3d2b1f] font-semibold text-sm mb-3 flex items-center gap-2">
            <svg className="w-4 h-4 text-[#8b1a1a]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            구매 안내
          </h5>
          <ul className="space-y-2">
            {notices.map((notice) => (
              <li key={notice} className="flex items-start gap-2 text-xs text-[#6b4c3b]">
                <span className="mt-1 flex-shrink-0">·</span>
                {notice}
              </li>
            ))}
          </ul>
        </motion.div>

      </div>
    </section>
  )
}
