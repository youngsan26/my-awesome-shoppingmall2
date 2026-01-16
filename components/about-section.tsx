export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-muted-foreground uppercase mb-4">Our Story</p>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground text-balance">브랜드 소개</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="border-l-2 border-accent pl-6">
              <span className="text-6xl font-serif text-foreground">1</span>
              <h3 className="text-xl font-medium text-foreground mt-2">창립 비전</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                2010년 서울에서 시작된 MAISON은 한국적 감성과 유럽의 장인 정신을 결합한 새로운 패션 언어를 제시합니다.
                모든 컬렉션은 디테일에 대한 집착과 지속 가능한 미래를 향한 약속을 담고 있습니다.
              </p>
            </div>

            <div className="border-l-2 border-accent pl-6">
              <span className="text-6xl font-serif text-foreground">2</span>
              <h3 className="text-xl font-medium text-foreground mt-2">장인 정신</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                최고급 원단과 숙련된 장인들의 손끝에서 탄생하는 MAISON의 의류는 시간이 지나도 변치 않는 가치를 지닙니다.
                트렌드를 넘어 영원한 스타일을 추구합니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] bg-secondary rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80" alt="MAISON 디자이너" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[3/4] bg-secondary rounded-lg overflow-hidden mt-8">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80" alt="프리미엄 원단" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
