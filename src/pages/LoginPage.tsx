import { useState } from 'react'
import { useAuthStore } from '@/stores/authStore'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { BentoInput } from '@/components/ui/BentoInput'
import { LoadingOverlay } from '@/components/ui/LoadingOverlay'
import { Zap } from 'lucide-react'

export function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = isLogin
      ? await signIn(email, password)
      : await signUp(email, password)

    if (error) {
      setError(error.message)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-cream-50">
      {loading && <LoadingOverlay message={isLogin ? 'Entrando...' : 'Criando conta...'} />}

      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-bento">
            <Zap className="w-8 h-8 text-dark-900" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-dark-900 mb-2">SlideBuilder</h1>
        <p className="text-center text-dark-700/60 text-sm mb-8">
          Reestilize suas apresentações com IA
        </p>

        <BentoCard>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <BentoInput
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <BentoInput
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            <BentoButton type="submit" className="w-full">
              {isLogin ? 'Entrar' : 'Criar conta'}
            </BentoButton>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
              }}
              className="text-sm text-dark-700 hover:text-dark-900 transition-colors"
            >
              {isLogin ? 'Não tem conta? Criar conta' : 'Já tem conta? Entrar'}
            </button>
          </div>
        </BentoCard>
      </div>
    </div>
  )
}
