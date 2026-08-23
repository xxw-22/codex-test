import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArticleCard } from '../components/ArticleCard'
import { EditorialCover } from '../components/EditorialCover'
import { articles, getArticleBySlug } from '../data'

export function ArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticleBySlug(slug)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!article) return
    document.title = `${article.title}｜潜时`
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', article.summary)

    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0)
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [article])

  const currentIndex = article ? articles.findIndex((item) => item.slug === article.slug) : -1
  const previous = currentIndex > 0 ? articles[currentIndex - 1] : undefined
  const next = currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined
  const related = useMemo(() => article ? articles.filter((item) => item.slug !== article.slug).slice(0, 2) : [], [article])

  if (!article) {
    return (
      <section className="not-found compact-page">
        <span className="giant-code">404</span>
        <h1>这篇文章不在这里。</h1>
        <p>它可能已经移动，或者地址并不完整。</p>
        <Link className="primary-link" to="/">返回文章目录</Link>
      </section>
    )
  }

  return (
    <>
      <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <article className="article-page">
        <header className="article-hero page-grid">
          <div className="article-rail">
            <Link to="/" className="back-link">返回目录</Link>
            <span>文章 {article.number}</span>
          </div>
          <div className="article-heading">
            <div className="eyebrow-row"><span className="eyebrow">{article.category}</span><span>{article.publishedAt}</span></div>
            <h1>{article.title}</h1>
            <p className="article-deck">{article.summary}</p>
            <div className="article-meta"><span>{article.readingMinutes} 分钟阅读</span><span>{article.sections.length} 个章节</span></div>
          </div>
          <div className="article-cover"><EditorialCover article={article} compact /></div>
        </header>

        <div className="article-layout">
          <aside className="article-toc" aria-label="文章目录">
            <p>本文目录</p>
            <ol>{article.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index + 1}`}>{section.heading}</a></li>)}</ol>
          </aside>
          <div className="article-body">
            {article.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <div className="section-label">0{index + 1}</div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.pullQuote && <blockquote>{section.pullQuote}</blockquote>}
                {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
          </div>
        </div>
      </article>

      <nav className="article-pagination" aria-label="前后文章">
        <div>{previous ? <><span>上一篇</span><Link to={`/articles/${previous.slug}`}>{previous.title}</Link></> : <span />}</div>
        <div>{next ? <><span>下一篇</span><Link to={`/articles/${next.slug}`}>{next.title}</Link></> : <span />}</div>
      </nav>

      <section className="related-section" aria-labelledby="related-title">
        <header className="section-header"><div><span className="section-number">04</span><h2 id="related-title">继续阅读</h2></div></header>
        <div className="related-grid">{related.map((item) => <ArticleCard article={item} variant="compact" key={item.slug} />)}</div>
      </section>
    </>
  )
}

