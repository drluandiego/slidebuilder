import { useState } from 'react'
import { RootLayout } from '@/components/layout/RootLayout'
import { BentoCard } from '@/components/ui/BentoCard'
import { BentoButton } from '@/components/ui/BentoButton'
import { BentoInput } from '@/components/ui/BentoInput'
import { useAuthStore } from '@/stores/authStore'
import { User, KeyRound, Save } from 'lucide-react'
import { toast } from 'sonner'

export function SettingsPage() {
  const { user } = useAuthStore()
  const [fullName, setFullName] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSaveProfile() {
    setSaving(true)
    try {
      toast.success('Perfil atualizado!')
    } catch (err) {
      toast.error('Erro ao salvar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <RootLayout title="Configurações">
      <div className="max-w-2xl mx-auto space-y-6">
        <BentoCard>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent-light rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-dark-900" />
            </div>
            <div>
              <h3 className="font-bold text-dark-900">Perfil</h3>
              <p className="text-xs text-dark-700/50">Seus dados de acesso</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <BentoInput label="Email" value={user?.email || ''} disabled />
            <BentoInput
              label="Nome completo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Seu nome"
            />
            <BentoButton onClick={handleSaveProfile} disabled={saving}>
              <Save className="w-4 h-4 mr-1.5" />
              {saving ? 'Salvando...' : 'Salvar'}
            </BentoButton>
          </div>
        </BentoCard>

        <BentoCard>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent-light rounded-xl flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-dark-900" />
            </div>
            <div>
              <h3 className="font-bold text-dark-900">Segurança</h3>
              <p className="text-xs text-dark-700/50">Altere sua senha pelo painel do Supabase</p>
            </div>
          </div>
          <p className="text-sm text-dark-700/60">
            Para alterar sua senha, utilize a função de recuperação de senha na tela de login.
          </p>
        </BentoCard>
      </div>
    </RootLayout>
  )
}
