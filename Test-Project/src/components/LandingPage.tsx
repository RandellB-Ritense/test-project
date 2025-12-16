import LoginForm from './LoginForm'

export default function LandingPage() {
  const handleLogin = (data: { name: string; password: string }) => {
    // Placeholder login handling – replace with real auth integration
    // For now, just greet the user to acknowledge the action
    alert(`Welcome, ${data.name}!`)
  }

  return (
    <main className="landing">
      <div className="brand-bg" aria-hidden="true" />
      <section className="hero" aria-label="Welcome">
        <div className="hero-content">
          <div className="logo-mark" aria-hidden="true">✨</div>
          <h1 className="product-name">Surprize</h1>
          <p className="tagline">A delightful start to doing your best work.</p>
        </div>
        <div className="auth-card" role="region" aria-label="Sign in">
          <h2 id="login-title">Sign in to continue</h2>
          <LoginForm onSubmit={handleLogin} />
          <p className="hint">Use any name and password to preview the experience.</p>
        </div>
      </section>
      <footer className="footer" aria-label="Footer">
        <small>© {new Date().getFullYear()} Surprize Labs</small>
      </footer>
    </main>
  )
}
