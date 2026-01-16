import { Leaf, Heart, Sparkles, Globe } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "지속 가능성",
    description: "환경을 생각하는 소재 선택과 생산 과정을 통해 지속 가능한 패션을 실현합니다.",
  },
  {
    icon: Heart,
    title: "장인 정신",
    description: "모든 제품은 숙련된 장인들의 손끝에서 정성스럽게 완성됩니다.",
  },
  {
    icon: Sparkles,
    title: "시대를 초월한 디자인",
    description: "트렌드에 휘둘리지 않는 클래식한 아름다움을 추구합니다.",
  },
  {
    icon: Globe,
    title: "글로벌 감각",
    description: "한국적 감성과 세계적 트렌드를 조화롭게 융합합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-muted-foreground uppercase mb-4">Our Values</p>
          <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground text-balance">MAISON의 철학</h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            우리는 단순히 옷을 만드는 것이 아닌, 삶의 방식을 제안합니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6 rounded-lg hover:bg-secondary transition-colors">
              <div className="w-12 h-12 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-4">
                <value.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
