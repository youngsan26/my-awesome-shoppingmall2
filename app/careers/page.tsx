import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Briefcase, MapPin, Clock, Users, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CareersPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* 헤더 섹션 */}
          <div className="text-center mb-16">
            <p className="text-sm tracking-widest text-muted-foreground uppercase mb-4">Join Us</p>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-6">
              채용정보
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              MAISON과 함께 성장할 인재를 찾고 있습니다.
            </p>
          </div>

          {/* 채용 공고 카드 */}
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 mb-8 shadow-sm">
            <div className="flex items-start justify-between mb-6 pb-6 border-b border-border">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif font-medium text-foreground mb-4">
                  상품기획자 (MD)
                </h2>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>정규직</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>서울 강남구</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>주 5일 근무</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 직무 소개 */}
            <div className="mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">직무 소개</h3>
              <p className="text-muted-foreground leading-relaxed">
                MAISON의 상품기획자는 브랜드의 핵심 가치를 상품으로 구현하는 역할을 담당합니다. 
                시장 트렌드 분석, 상품 기획, 생산 관리, 판매 전략 수립까지 전 과정에 참여하며, 
                브랜드의 방향성과 상품력 향상을 주도합니다.
              </p>
            </div>

            {/* 주요 업무 */}
            <div className="mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">주요 업무</h3>
              <ul className="space-y-3">
                {[
                  "시장 트렌드 및 경쟁사 분석을 통한 상품 기획",
                  "시즌별 컬렉션 기획 및 라인업 구성",
                  "원가 관리 및 상품 가격 책정",
                  "생산 업체 선정 및 협상, 품질 관리",
                  "매출 분석 및 상품 재고 관리",
                  "매장 진열 기획 및 판촉 전략 수립",
                  "신규 브랜드 및 상품 개발 검토"
                ].map((task, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 자격 요건 */}
            <div className="mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">자격 요건</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">필수 요건</h4>
                  <ul className="space-y-2 ml-6">
                    {[
                      "패션/섬유/의류 관련 학과 학사 이상",
                      "패션 MD 경력 3년 이상 (여성복 우대)",
                      "Excel, PowerPoint 활용 능력",
                      "트렌드 감각 및 상품 기획 역량",
                      "업체 협상 및 커뮤니케이션 능력"
                    ].map((req, index) => (
                      <li key={index} className="text-muted-foreground list-disc">
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">우대 사항</h4>
                  <ul className="space-y-2 ml-6">
                    {[
                      "프리미엄 패션 브랜드 MD 경험",
                      "해외 브랜드 라이센싱 경험",
                      "영어 회화 가능자",
                      "데이터 분석 도구 활용 가능자 (Tableau, Power BI 등)"
                    ].map((req, index) => (
                      <li key={index} className="text-muted-foreground list-disc">
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 근무 조건 */}
            <div className="mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">근무 조건</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">복리후생</div>
                    <div className="text-sm text-muted-foreground">
                      건강검진, 명절 상여금, 경조사 지원, 휴가비, 교육 지원 등
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-foreground">근무시간</div>
                    <div className="text-sm text-muted-foreground">
                      주 5일 (09:00 ~ 18:00), 점심시간 1시간
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 지원 안내 */}
            <div className="bg-secondary/50 rounded-lg p-6 mb-8">
              <h3 className="text-xl font-medium text-foreground mb-4">지원 안내</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                지원서는 이메일로 접수해주세요. 서류 전형 후 합격자에 한해 개별 연락 드립니다.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>
                  <strong className="text-foreground">이메일:</strong> careers@maison.com
                </div>
                <div>
                  <strong className="text-foreground">제목:</strong> [상품기획자] 성명_지원
                </div>
                <div>
                  <strong className="text-foreground">첨부파일:</strong> 이력서, 자기소개서, 포트폴리오
                </div>
              </div>
            </div>

            {/* 버튼 */}
            <div className="flex gap-4">
              <Link href="/">
                <Button variant="outline" className="w-full md:w-auto">
                  홈으로 돌아가기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
