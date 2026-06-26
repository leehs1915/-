import { motion } from 'framer-motion'

const PRODUCTS = [
  {
    id: 'daechubang',
    label: '시그니처 메뉴',
    name: '대추빵',
    image: 'https://www.menutong.com/data/editor/2112/a87d6c95894067108061e43d6f4024ed_1638334701_468.jpg',
    description: '대추를 달여 18시간 숙성시켜 만든 안가네 대추빵. 설탕 없이 순수 대추의 단맛만으로 정성껏 만들어, 달콤하고 쫄깃한 식감과 은은한 대추 향이 가득합니다.',
    prices: [
      { unit: '1개', price: '2,500원' },
      { unit: '4개', price: '10,000원' },
    ],
    tags: ['국내산 대추', '방부제 무첨가', '당일 생산', '설탕 무첨가'],
  },
  {
    id: 'giftbox',
    label: '선물용 추천',
    name: '선물박스',
    image: 'https://www.menutong.com/data/editor/2112/a87d6c95894067108061e43d6f4024ed_1638334701_2956.jpg',
    description: '소중한 분께 드리는 안가네 대추빵 선물세트. 정성스럽게 포장된 박스에 담아 특별한 날, 마음을 전해보세요.',
    prices: [
      { unit: '소 (6개)', price: '15,000원' },
      { unit: '대 (12개)', price: '29,000원' },
    ],
    tags: ['선물 포장', '택배 가능', '15,000원 이상 배송'],
  },
]

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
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

        <div className="grid md:grid-cols-2 gap-8">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="bg-[#fdf8f3] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* 제품 이미지 */}
              <div className="relative w-full h-64 overflow-hidden bg-[#eedfc8]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                <div
                  className="w-full h-full items-center justify-center text-7xl hidden"
                  style={{ background: 'linear-gradient(135deg, #eedfc8, #d4a96a)' }}
                >
                  🍞
                </div>
              </div>

              {/* 제품 정보 */}
              <div className="p-7">
                <p className="text-[#8b1a1a] text-xs font-semibold tracking-widest mb-1 uppercase">
                  {product.label}
                </p>
                <h3 className="text-[#3d2b1f] text-2xl font-bold mb-3">{product.name}</h3>
                <p className="text-[#6b4c3b] text-sm leading-relaxed mb-5">{product.description}</p>

                {/* 가격 */}
                <div className="flex gap-3 mb-5">
                  {product.prices.map(({ unit, price }) => (
                    <div
                      key={unit}
                      className="flex-1 bg-white rounded-xl p-3 text-center border border-[#e8d5c0]"
                    >
                      <p className="text-[#6b4c3b] text-xs mb-1">{unit}</p>
                      <p className="text-[#8b1a1a] text-lg font-bold">{price}</p>
                    </div>
                  ))}
                </div>

                {/* 태그 */}
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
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
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-[#6b4c3b]/60 text-sm mt-10"
        >
          * 모든 제품은 당일 생산되며, 재고가 소진되면 판매가 종료됩니다.
        </motion.p>
      </div>
    </section>
  )
}
