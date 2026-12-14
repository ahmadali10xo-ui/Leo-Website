import { Icon } from './components/Icons'
import LeoHero from './components/LeoHero'
import { downloads, features, links, VERSION } from './data/site'

const year = new Date().getFullYear()

export default function App() {
  return (
    <>
      <header className="bar">
        <a className="brand" href="#top">Leo</a>
        <a className="bar-link" href={links.repo} target="_blank" rel="noopener noreferrer">
          <Icon name="github" size={20} /> GitHub
        </a>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <h1>Meet Leo.</h1>
            <p className="subtitle">Your little desktop companion.</p>
            <p className="lead">
              Bring a little life to your desktop with Leo, a cute and interactive virtual cat that keeps you
              company while you work, study, or relax.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={downloads.windows.url}>
                <Icon name="download" size={20} /> Download for Windows
              </a>
              <a className="btn btn-quiet" href={downloads.linuxAppImage.url}>
                <Icon name="download" size={20} /> Download for Linux
              </a>
            </div>
            <p className="fine">Version {VERSION} · Free · Open source on GitHub</p>
          </div>
          <LeoHero />
        </section>

        <section className="band" aria-labelledby="features">
          <div className="wrap">
            <h2 id="features">Small cat, big personality</h2>
            <ul className="features">
              {features.map((f) => (
                <li key={f.title}>
                  <span className="icon-chip"><Icon name={f.icon} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap about" aria-labelledby="about">
          <h2 id="about">About Leo</h2>
          <p>
            Leo is a little cat who lives on your desktop. He wanders, naps, stretches, and sometimes comes
            over to say hello when your cursor gets close. He keeps you company without asking for anything,
            just like a real cat.
          </p>
          <p>Leo is open source, so you can read the code or follow along on GitHub.</p>
        </section>

        <section className="band" id="download" aria-labelledby="download-title">
          <div className="wrap">
            <h2 id="download-title">Download Leo</h2>
            <p className="section-note">Version {VERSION}</p>
            <div className="dl-grid">
              <article className="dl-card">
                <h3>Windows</h3>
                <p>64-bit installer</p>
                <a className="btn btn-primary" href={downloads.windows.url}>
                  <Icon name="download" size={20} /> Download .exe
                </a>
                <span className="size">{downloads.windows.size}</span>
              </article>
              <article className="dl-card">
                <h3>Linux</h3>
                <p>64-bit AppImage or Debian package</p>
                <a className="btn btn-primary" href={downloads.linuxAppImage.url}>
                  <Icon name="download" size={20} /> Download AppImage
                </a>
                <span className="size">
                  {downloads.linuxAppImage.size} ·{' '}
                  <a href={downloads.linuxDeb.url}>.deb ({downloads.linuxDeb.size})</a>
                </span>
              </article>
            </div>
            <p className="section-note">
              On Linux, Leo works best on an X11 session. Wayland limits cursor tracking and window
              positioning.
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-inner">
          <strong>Leo Desktop Pet</strong>
          <nav aria-label="Project links">
            <a href={links.repo} target="_blank" rel="noopener noreferrer">GitHub Repository</a>
            <a href={links.releases} target="_blank" rel="noopener noreferrer">GitHub Releases</a>
          </nav>
          <small>© {year} Leo Desktop Pet. All rights reserved.</small>
        </div>
      </footer>
    </>
  )
}
