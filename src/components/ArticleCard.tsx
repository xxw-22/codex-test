import { Link } from 'react-router-dom'
import type { Article } from '../data'
import { EditorialCover } from './EditorialCover'

export function ArticleCard({ article, variant = 'standard' }: { article: Article; variant?: 'standard' | 'compact' }) {
  return (
    <article className={`article-card article-card--${variant}`}>
      <Link to={`/articles/${article.slug}`} className="card-cover-link" aria-label={`阅读：${article.title}`}>
        <EditorialCover article={article} compact={variant === 'compact'} />
      </Link>
      <div className="card-copy">
        <div className="eyebrow-row">
          <span className="eyebrow">{article.category}</span>
          <span className="card-date">{article.publishedAt}</span>
        </div>
        <h3><Link to={`/articles/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.summary}</p>
        <div className="card-footer"><span>{article.readingMinutes} 分钟阅读</span><Link className="text-link" to={`/articles/${article.slug}`}>阅读全文</Link></div>
      </div>
    </article>
  )
}

