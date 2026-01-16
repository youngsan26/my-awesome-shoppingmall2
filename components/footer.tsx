import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-wider text-foreground">
              MAISON
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm">
              시대를 초월한 우아함과 현대적 감각이 만나는 곳, MAISON에서 당신만의 스타일을 찾아보세요.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-foreground uppercase tracking-wide mb-4">회사</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  브랜드 소개
                </Link>
              </li>
              <li>
                <Link
                  href="#collection"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  컬렉션
                </Link>
              </li>
              <li>
                <Link href="#values" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  철학
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  문의하기
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  채용정보
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-foreground uppercase tracking-wide mb-4">고객센터</h4>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">평일 10:00 - 18:00</li>
              <li className="text-sm text-muted-foreground">점심 12:00 - 13:00</li>
              <li className="text-sm text-muted-foreground">주말 및 공휴일 휴무</li>
              <li className="text-sm text-foreground">1588-1234</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 MAISON. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              이용약관
            </Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
