export default function Footer() {
  return (
    <footer className="bg-[#3d2b1f] text-[#c4a882] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="text-white font-bold text-lg">안가네 대추빵 세종점</p>
          <p className="text-sm mt-1">세종특별자치시 보듬4로 9, 1층 123호 · 010-1234-5678</p>
        </div>
        <div className="text-sm text-center md:text-right">
          <p>영업시간: 매일 10:00 – 19:00</p>
          <p className="mt-1 text-xs text-[#c4a882]/60">© 2024 안가네 대추빵. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
