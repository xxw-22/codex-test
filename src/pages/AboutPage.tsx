import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <div className="about-page">
      <header className="about-hero page-grid">
        <div className="about-index">A—01</div>
        <div>
          <p className="section-kicker">关于潜时</p>
          <h1>我们需要的，<br />不是更多时间。<br /><em>而是更完整的时间。</em></h1>
        </div>
        <p className="about-lead">「潜时」是一份关于深度工作与专注的独立中文知识刊物。我们寻找能够在真实生活中反复使用的方法，而不是更密集的待办清单。</p>
      </header>

      <section className="principles-section">
        <header className="section-header"><div><span className="section-number">01</span><h2>内容原则</h2></div></header>
        <div className="principles-grid">
          <article><span>01</span><h3>从现实摩擦出发</h3><p>不假设每个人都有完整、安静、随时可支配的一天。方法必须能在有限条件中成立。</p></article>
          <article><span>02</span><h3>解释为什么有效</h3><p>不只给出步骤，也说明方法试图改变什么，让读者能够判断它是否适合自己。</p></article>
          <article><span>03</span><h3>留下调整空间</h3><p>工作系统不是标准答案。每篇文章都应提供可以缩小、暂停或重新开始的余地。</p></article>
        </div>
      </section>

      <section className="update-section page-grid">
        <div className="about-index">02</div>
        <div><p className="section-kicker">如何更新</p><h2>缓慢，但持续。</h2></div>
        <div><p>首版文章以本地数据维护。每次发布经过写作、删减、排版与校对，再随网站一起更新。</p><Link className="primary-link" to="/">浏览全部文章</Link></div>
      </section>
    </div>
  )
}

