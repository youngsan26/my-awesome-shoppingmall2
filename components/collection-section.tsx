import { ArrowRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    title: "2026 S/S 컬렉션",
    description: "봄의 시작을 알리는 가벼운 실루엣",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
  },
  {
    title: "시그니처 라인",
    description: "MAISON의 아이코닉한 피스들",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  },
  {
    title: "에센셜 컬렉션",
    description: "매일 입는 특별한 기본",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="py-24 px-6 bg-secondary">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="text-sm tracking-widest text-muted-foreground uppercase mb-4">Collections</p>
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground text-balance">최신 컬렉션</h2>
          </div>
          <Link
            href="#"
            className="group flex items-center gap-2 mt-6 md:mt-0 text-sm tracking-wide text-foreground hover:text-accent transition-colors"
          >
            <span className="uppercase">전체 보기</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Link href="#" key={index} className="group">
              <div className="aspect-[4/5] bg-card rounded-lg overflow-hidden mb-4">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-lg font-medium text-foreground group-hover:text-accent transition-colors">
                {collection.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">{collection.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
