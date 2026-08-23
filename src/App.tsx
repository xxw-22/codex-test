import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { SiteFooter, SiteHeader } from './components/SiteChrome'
import { AboutPage } from './pages/AboutPage'
import { ArticlePage } from './pages/ArticlePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

function DocumentMeta() {
  const location = useLocation()

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': '潜时｜把注意力留给真正重要的事',
      '/about': '关于潜时｜把注意力留给真正重要的事',
    }
    document.title = titles[location.pathname] ?? '潜时｜深度工作与专注'
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return null
}

export default function App() {
  return (
    <div className="site-shell">
      <DocumentMeta />
      <SiteHeader />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
