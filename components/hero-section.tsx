import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-foreground leading-tight text-balance">
          시대를 초월한 우아함이
          <br />
          현대적 감각과 만나다
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          MAISON의 엄선된 컬렉션으로 당신만의 스타일을 완성하세요.
          <br />
          모든 순간을 특별하게 만드는 프리미엄 패션.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="#about"
            className="group flex items-center gap-2 text-sm tracking-wide text-foreground hover:text-accent transition-colors"
          >
            <span className="uppercase">브랜드 스토리</span>
            <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="#collection"
            className="group flex items-center gap-2 text-sm tracking-wide text-foreground hover:text-accent transition-colors"
          >
            <span className="uppercase">컬렉션 보기</span>
            <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-16 w-full max-w-3xl mx-auto">
        <div className="aspect-[16/9] bg-secondary rounded-lg overflow-hidden">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80" alt="MAISON 매장 인테리어" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}
