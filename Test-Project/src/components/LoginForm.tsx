import { useState, FormEvent } from 'react'

type Props = {
  onSubmit?: (data: { name: string; password: string }) => void
}

export default function LoginForm({ onSubmit }: Props) {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !password) {
      setError('Please enter your name and password.')
      return
    }
    setError(null)
    onSubmit?.({ name: name.trim(), password })
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} aria-labelledby="login-title">
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />
      </div>
      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}
      <button type="submit" className="btn-primary" aria-label="Sign in">
        Sign in
      </button>
    </form>
  )
}
