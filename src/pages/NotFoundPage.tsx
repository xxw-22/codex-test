import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found compact-page">
      <span className="giant-code">404</span>
      <p className="section-kicker">页面未找到</p>
      <h1>这里暂时没有内容。</h1>
      <p>请检查地址，或者回到文章目录重新开始。</p>
      <Link className="primary-link" to="/">返回首页</Link>
    </section>
  )
}

