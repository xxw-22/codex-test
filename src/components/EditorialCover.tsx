import type { Article } from '../data'

export function EditorialCover({ article, compact = false }: { article: Article; compact?: boolean }) {
  return (
    <div className={`editorial-cover cover-${article.coverVariant} ${compact ? 'is-compact' : ''}`} aria-hidden="true">
      <div className="cover-grain" />
      <div className="cover-chip">潜时 · {article.number}</div>
      <div className="cover-sun" />
      <div className="cover-arch" />
      <div className="cover-number">{article.number}</div>
      <div className="cover-title">{article.coverTitle}</div>
      <div className="cover-bottomline"><span>{article.category}</span><span>{article.readingMinutes} min</span></div>
    </div>
  )
}
