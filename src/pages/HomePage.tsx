import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { EditorialCover } from '../components/EditorialCover'
import { articles, categories, type Category } from '../data'

export function HomePage() {
  const featured = articles.find((article) => article.featured) ?? articles[0]
  const [activeCategory, setActiveCategory] = useState<'全部' | Category>('全部')
  const filteredArticles = useMemo(
    () => activeCategory === '全部' ? articles : articles.filter((article) => article.category === activeCategory),
    [activeCategory],
  )

  return (
    <>
      <section className="soft-hero" aria-labelledby="home-title">
        <div className="hero-glow hero-glow--one" aria-hidden="true" />
        <div className="hero-glow hero-glow--two" aria-hidden="true" />
        <div className="soft-hero__inner">
          <div className="hero-meta"><span>潜时 · ISSUE 01</span><span>2026 / 秋</span></div>
          <div className="hero-copy">
            <p className="section-kicker">关于深度工作、注意力与工作系统</p>
            <h1 id="home-title">让重要的事，<br /><em>慢慢变得清晰。</em></h1>
            <p className="hero-intro">在不断被打断的日常里，重新找回一段完整、安静而属于自己的时间。这里不鼓吹更快，只讨论如何更深入地完成。</p>
            <div className="hero-actions">
              <Link className="primary-link" to={`/articles/${featured.slug}`}>阅读本期主文</Link>
              <a className="quiet-link" href="#archive">浏览全部文章</a>
            </div>
          </div>
          <div className="hero-featured">
            <p>本期主文</p>
            <Link to={`/articles/${featured.slug}`} aria-label={`阅读本期主文：${featured.title}`}>
              <EditorialCover article={featured} />
            </Link>
            <div className="hero-featured-copy"><span>{featured.readingMinutes} 分钟阅读</span><strong>{featured.title}</strong></div>
          </div>
        </div>
      </section>

      <section className="intention-section" aria-label="刊物原则">
        <div className="intention-intro"><p className="section-kicker">潜时相信</p><h2>专注不是挤出的效率，<br />而是被温柔保护的空间。</h2></div>
        <div className="intention-list">
          <article><span>01</span><h3>留出完整</h3><p>少一点无意识切换，多一点连续思考。</p></article>
          <article><span>02</span><h3>允许余白</h3><p>不让每一分钟都被安排，才有机会真正恢复。</p></article>
          <article><span>03</span><h3>缓慢迭代</h3><p>用能持续的系统，替代短期爆发的意志。</p></article>
        </div>
      </section>

      <section className="archive-section" id="archive" aria-labelledby="archive-title">
        <header className="section-header section-header--soft">
          <div><p className="section-kicker">阅读索引</p><h2 id="archive-title">从一个问题开始，<br />带走一个可以尝试的方法。</h2></div>
          <p>每一篇文章都从真实的工作摩擦出发，给出足够具体、也留有调整空间的思路。</p>
        </header>

        <div className="filter-bar" role="group" aria-label="按分类筛选文章">
          {(['全部', ...categories] as const).map((category) => (
            <button
              type="button"
              className={activeCategory === category ? 'is-active' : ''}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              key={category}
            >
              {category}<span>{category === '全部' ? articles.length : articles.filter((article) => article.category === category).length}</span>
            </button>
          ))}
        </div>

        <div className="article-grid" aria-live="polite">
          {filteredArticles.map((article) => <ArticleCard article={article} key={article.slug} />)}
        </div>
      </section>

      <section className="about-teaser">
        <div className="about-teaser__copy">
          <p className="section-kicker">关于这本刊物</p>
          <h2>把注意力，<br /><em>留给真正重要的事。</em></h2>
          <p>「潜时」记录帮助我们减少切换、进入深处、完成重要工作的环境与方法。</p>
          <Link className="primary-link primary-link--light" to="/about">了解潜时</Link>
        </div>
        <div className="about-teaser__shape" aria-hidden="true"><span>潜</span><i /><b /></div>
      </section>
    </>
  )
}

