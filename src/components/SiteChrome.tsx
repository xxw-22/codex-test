import { Link, NavLink } from 'react-router-dom'

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-lockup" to="/" aria-label="潜时首页">
          <span className="brand-mark" aria-hidden="true">潜</span>
          <span className="brand-name">潜时</span>
        </Link>
        <p className="header-motto">把注意力留给真正重要的事。</p>
        <nav aria-label="主导航" className="primary-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'is-active' : undefined}>文章</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'is-active' : undefined}>关于</NavLink>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div><Link className="footer-brand" to="/">潜时</Link><p>深度工作与专注的独立知识刊物。</p></div>
        <p>© 2026 潜时 · 缓慢更新，持续思考</p>
      </div>
    </footer>
  )
}
