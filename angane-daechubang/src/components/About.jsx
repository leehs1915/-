import { motion } from 'framer-motion'

const features = [
  {
    icon: '🌿',
    title: '국내산 재료',
    desc: '엄선된 국내산 대추만을 사용하여 믿을 수 있는 품질을 지킵니다.',
  },
  {
    icon: '🔥',
    title: '매일 직접 굽는 빵',
    desc: '매일 아침 신선하게 구워내어 가장 맛있는 상태로 드실 수 있습니다.',
  },
  {
    icon: '❤️',
    title: '정성과 전통',
    desc: '오랜 전통 방식으로 빚어낸 대추빵에 진심을 담았습니다.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#fdf8f3]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#8b1a1a] tracking-widest text-sm font-medium mb-2">ABOUT</p>
          <h2 className="text-[#3d2b1f] text-4xl font-bold mb-4">가게 소개</h2>
          <div className="w-12 h-1 bg-[#8b1a1a] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-[#3d2b1f] text-2xl font-bold mb-5 leading-snug">
              한 입에 담긴<br />
              <span className="text-[#8b1a1a]">대추의 진심</span>
            </h3>
            <p className="text-[#6b4c3b] leading-relaxed mb-4">
              안가네 대추빵은 국내산 대추의 건강함과 달콤함을 빵 한 개에 정성껏 담아냈습니다.
              세종에서 시작된 작은 대추빵 가게이지만, 맛과 정성만큼은 그 어느 곳에도 뒤지지 않습니다.
            </p>
            <p className="text-[#6b4c3b] leading-relaxed">
              방부제 없이 매일 직접 구워내는 신선한 대추빵으로 여러분의 하루를 따뜻하게 채워드리겠습니다.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-64 rounded-2xl flex items-center justify-center text-8xl shadow-inner"
            style={{ background: 'linear-gradient(135deg, #eedfc8, #d4a96a)' }}
          >
            🏪
          </motion.div>
        </div>

        {/* 특징 카드 */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="text-5xl mb-4">{f.icon}</div>
              <h4 className="text-[#3d2b1f] font-bold text-lg mb-2">{f.title}</h4>
              <p className="text-[#6b4c3b] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
