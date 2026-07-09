import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search } from 'lucide-react'
import FadeUp from '../components/FadeUp'

const categories = ['All', 'Ecology', 'Design', 'Urban', 'Horticulture', 'Sustainability', 'Practice']

const posts = [
  {
    title: 'The Case for Rewilding Private Estates in Kenya',
    category: 'Ecology',
    date: 'May 14, 2026',
    readTime: '8 min read',
    author: 'Gad Maina',
    authorRole: 'Founder',
    img: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
    excerpt: 'Why more estate owners are choosing biodiversity over manicured lawns and the ecological dividends that follow.',
    featured: true,
  },
  {
    title: 'Drought-Tolerant Planting for the Modern African Garden',
    category: 'Horticulture',
    date: 'April 28, 2026',
    readTime: '6 min read',
    author: 'Laura Lumasei',
    authorRole: 'Principal Designer',
    img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
    excerpt: 'Resilient planting strategies that thrive in variable rainfall while reducing irrigation dependency.',
    featured: false,
  },
  {
    title: 'Urban Heat Islands: How Landscape Architecture Fights Back',
    category: 'Urban',
    date: 'March 19, 2026',
    readTime: '7 min read',
    author: 'Gad Maina',
    authorRole: 'Founder',
    img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80',
    excerpt: 'How canopy, permeability, and green corridors are reshaping thermal comfort in Kenyan cities.',
    featured: false,
  },
  {
    title: 'What Does a Landscape Architect Actually Do?',
    category: 'Practice',
    date: 'February 10, 2026',
    readTime: '5 min read',
    author: 'Laura Lumasei',
    authorRole: 'Principal Designer',
    img: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=600&q=80',
    excerpt: 'Beyond pretty drawings: how landscape architecture shapes durability, biodiversity, and use.',
    featured: false,
  },
  {
    title: 'The Art of the Dry Stone Wall in Kenyan Landscapes',
    category: 'Design',
    date: 'January 24, 2026',
    readTime: '9 min read',
    author: 'Laura Lumasei',
    authorRole: 'Principal Designer',
    img: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80',
    excerpt: 'Traditional construction techniques reimagined for ecologically rich and striking landscapes.',
    featured: false,
  },
  {
    title: 'Biodiversity Net Gain: What It Means for Developers',
    category: 'Sustainability',
    date: 'December 8, 2025',
    readTime: '6 min read',
    author: 'Gad Maina',
    authorRole: 'Founder',
    img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
    excerpt: 'A practical primer on biodiversity net gain and how developers can integrate it from concept stage.',
    featured: false,
  },
  {
    title: 'Designing with Rain: Stormwater as a Landscape Asset',
    category: 'Sustainability',
    date: 'November 15, 2025',
    readTime: '7 min read',
    author: 'Gad Maina',
    authorRole: 'Founder',
    img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80',
    excerpt: 'Rain gardens and permeable systems can convert stormwater into ecological and experiential value.',
    featured: false,
  },
  {
    title: 'Five Native Trees Every Kenyan Garden Should Have',
    category: 'Horticulture',
    date: 'October 22, 2025',
    readTime: '4 min read',
    author: 'Ashleigh Cateline',
    authorRole: 'Studio Administrator',
    img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=600&q=80',
    excerpt: 'Five native trees that support biodiversity, reduce maintenance burden, and age gracefully.',
    featured: false,
  },
]

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const featured = posts.find((p) => p.featured)!
  const rest = posts.filter((p) => !p.featured)
  const filtered = rest.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchQ = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <main>

      {/* â”€â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section
        className="relative h-[65vh] min-h-[440px] flex items-end overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="wrap relative z-10 pb-14 md:pb-18 flex flex-col items-center text-center">
          <p className="anim anim-1 label text-white/50 mb-5">Thinking & Insights</p>
          <h1 className="display text-white max-w-3xl mx-auto">
            <span className="anim anim-2 block">Field Notes</span>
            <span className="anim anim-3 block" style={{ color: 'var(--gold-fixed)' }}>from practice.</span>
          </h1>
        </div>
      </section>

      {/* â”€â”€â”€ FEATURED ARTICLE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section border-b border-[var(--rule)]">
        <div className="wrap">
          <FadeUp>
            <p className="label mb-6">Featured Article</p>
            <Link to="/blog" className="group grid lg:grid-cols-12 card overflow-hidden">
              <div className="lg:col-span-6 img-hover overflow-hidden" style={{ minHeight: '340px' }}>
                <img src={featured.img} alt={featured.title} className="w-full h-full object-cover" />
              </div>
              <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center">
                <p className="label mb-4">{featured.category} · {featured.date} · {featured.readTime}</p>
                <h2 className="font-serif text-3xl md:text-5xl leading-[1.02] mb-4 group-hover:text-[var(--forest)] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-[var(--ink-muted)] leading-relaxed text-sm mb-8">{featured.excerpt}</p>
                <div className="flex items-center justify-between pt-5 border-t border-[var(--rule)]">
                  <div>
                    <p className="text-sm font-medium text-[var(--ink)]">{featured.author}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{featured.authorRole}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[13px] text-[var(--forest)]">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* â”€â”€â”€ FILTER BAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="sticky top-24 z-30 bg-[var(--bg)]/96 backdrop-blur-sm border-b border-[var(--rule)]">
        <div className="wrap py-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                    : 'text-[var(--ink-muted)] border-transparent hover:text-[var(--ink)] hover:border-[var(--rule)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--ink-muted)]" />
            <input
              type="text"
              placeholder="Search articles"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full border border-[var(--rule)] bg-[var(--surface)] pl-9 pr-4 py-2 text-[13px] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--forest)] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* â”€â”€â”€ ARTICLES GRID â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="section">
        <div className="wrap">
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((post, i) => (
                <FadeUp key={post.title} delay={i * 55}>
                  <Link to="/blog" className="group block card overflow-hidden h-full">
                    <div className="img-hover aspect-[16/10] overflow-hidden">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <p className="label mb-3">{post.category} · {post.readTime}</p>
                      <h3 className="font-serif text-xl md:text-2xl leading-tight mb-3 group-hover:text-[var(--forest)] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">{post.excerpt}</p>
                      <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between">
                        <div>
                          <p className="text-[13px] font-medium text-[var(--ink)]">{post.author}</p>
                          <p className="text-xs text-[var(--ink-muted)]">{post.date}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--forest)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </Link>
                </FadeUp>
              ))}
            </div>
          ) : (
            <div className="card p-14 text-center">
              <p className="font-serif text-3xl mb-2">No matching articles.</p>
              <p className="text-[var(--ink-muted)] text-sm">Try a different category or keyword.</p>
            </div>
          )}
        </div>
      </section>

      {/* --- NEWSLETTER --------------------------------------------- */}
      <section className="bg-[var(--surface)] py-20 md:py-28 border-t border-[var(--rule)]">
        <div className="wrap max-w-2xl mx-auto text-center">
          <FadeUp>
            <p className="label mb-5">Newsletter</p>
            <h2 className="display-sm text-[var(--ink)] mb-4">The Eden Dispatch</h2>
            <p className="text-[var(--ink-muted)] text-[15px] leading-relaxed mb-10">
              Quarterly writing on landscape architecture, ecological performance, and resilient outdoor design in East Africa.
            </p>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3.5 border border-[var(--rule)] bg-white text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:border-[var(--ink)] text-[14px] transition-colors"
                style={{ borderRadius: '0px' }}
              />
              <button type="submit" className="btn-solid shrink-0" style={{ borderRadius: '0px' }}>Subscribe</button>
            </form>
          </FadeUp>
        </div>
      </section>
    </main>
  )
}
