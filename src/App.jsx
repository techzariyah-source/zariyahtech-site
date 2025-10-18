
import React from 'react'
import Logo from './components/Logo'

export default function App() {
  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white">
      <header style={{borderBottom: '1px solid #e6eef7'}}>
        <div style={{maxWidth: 1100, margin: '0 auto', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Logo width={64} height={64} />
            <div>
              <div style={{fontWeight: 700, fontSize: 18}}>ZariyahTech</div>
              <div style={{fontSize: 12, color: '#6b7280'}}>Talent-Led. Tech-Powered. Future-Ready.</div>
            </div>
          </div>
          <nav style={{display: 'flex', gap: 18, alignItems: 'center'}}>
            <a href="#about" style={{color: '#0f172a', textDecoration: 'none'}}>About</a>
            <a href="#services" style={{color: '#0f172a', textDecoration: 'none'}}>Services</a>
            <a href="#contact" style={{color: '#0f172a', textDecoration: 'none'}}>Contact</a>
          </nav>
        </div>
      </header>

      <main style={{maxWidth: 1100, margin: '40px auto', padding: '0 20px'}}>
        <section style={{display: 'flex', gap: 40, alignItems: 'center'}}>
          <div style={{flex: 1}}>
            <h1 style={{fontSize: 48, lineHeight: 1.05, margin: 0, color: '#0f172a'}}>Talent-Led. Tech-Powered. Future-Ready.</h1>
            <p style={{marginTop: 20, color: '#374151', fontSize: 18}}>
              At ZariyahTech, we build with skilled professionals to deliver scalable solutions that drive digital transformation.
            </p>
            <div style={{marginTop: 24, display: 'flex', gap: 12}}>
              <a href="#contact" style={{padding: '10px 18px', borderRadius: 999, background: 'linear-gradient(90deg,#06b6d4,#2563eb)', color: 'white', textDecoration: 'none'}}>Let's Connect</a>
              <a href="#services" style={{padding: '10px 18px', borderRadius: 999, border: '1px solid #e5e7eb', textDecoration: 'none', color: '#0f172a'}}>Learn more</a>
            </div>

            <div id="services" style={{marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12}}>
              <div><strong>AI</strong></div>
              <div><strong>Managed Services</strong></div>
              <div><strong>Software Development</strong></div>
              <div><strong>Business Consulting</strong></div>
              <div><strong>Telecom Solutions</strong></div>
            </div>
          </div>

          <div style={{width: 440, borderRadius: 16, overflow: 'hidden', boxShadow: '0 10px 30px rgba(16,24,40,0.06)'}}>
            <img src="/src/assets/hero.jpg" alt="team" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
        </section>

        <section id="about" style={{marginTop: 60}}>
          <h2 style={{fontSize: 22}}>About</h2>
          <p style={{color: '#374151'}}>We deliver technology-driven business outcomes by integrating innovation, engineering excellence, and domain expertise.</p>
        </section>

        <section id="contact" style={{marginTop: 60}}>
          <h2 style={{fontSize: 22}}>Contact</h2>
          <p style={{color: '#374151'}}>Static contact block — contact form not enabled. Please reach out to hello@zariyahtech.example (replace with real email) or connect via LinkedIn.</p>
        </section>
      </main>

      <footer style={{borderTop: '1px solid #e6eef7', marginTop: 60}}>
        <div style={{maxWidth: 1100, margin: '0 auto', padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <Logo width={40} height={40} />
            <div style={{fontSize: 14}}>© {new Date().getFullYear()} ZariyahTech</div>
          </div>
          <div style={{color: '#6b7280'}}>Privacy • Terms</div>
        </div>
      </footer>
    </div>
  )
}
