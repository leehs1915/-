import { useState, useEffect } from 'react'

const navItems = [
  { label: '메뉴', href: '#menu' },
  { label: '가게 소개', href: '#about' },
  { label: '구매하기', href: '#order' },
  { label: '오시는 길', href: '#location' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#fdf8f3]/95 backdrop-blur shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="flex flex-col leading-tight">
          <span className="text-[#8b1a1a] font-bold text-lg tracking-tight">안가네 대추빵</span>
          <span className="text-[#8b1a1a]/70 text-xs tracking-widest">세종점</span>
        </a>

        {/* 데스크탑 메뉴 */}
        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#3d2b1f] hover:text-[#8b1a1a] font-medium transition-colors text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 모바일 햄버거 */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <span className={`block w-6 h-0.5 bg-[#3d2b1f] transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#3d2b1f] transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#3d2b1f] transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* 모바일 드롭다운 */}
      {menuOpen && (
        <div className="md:hidden bg-[#fdf8f3]/98 border-t border-[#e8d5c0] px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#3d2b1f] hover:text-[#8b1a1a] font-medium text-sm"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
