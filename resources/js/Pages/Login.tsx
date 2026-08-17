import { router } from '@inertiajs/react'
import { useState } from 'react'
import { X } from 'lucide-react'
import LoginForm from '../components/auth/LoginForm'
import RegisterForm from '../components/auth/RegisterForm'

type AuthMode = 'login' | 'register'

interface Props {
  errors?: Record<string, string>
  /** Provided when Login is rendered as a modal (e.g. from ArticleDetailPage/ArticleListPage). */
  onClose?: () => void
  initialMode?: AuthMode
}

export default function Login({ errors = {}, onClose, initialMode = 'login' }: Props) {
  const [mode, setMode] = useState<AuthMode>(initialMode)

  // When used standalone (Inertia page at /login) there's no onClose handler,
  // so closing just navigates back home instead.
  function handleClose() {
    if (onClose) {
      onClose()
    } else {
      router.visit('/')
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        <div className="overflow-y-auto flex-1 p-8 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full">
          <div className="flex flex-col items-center mb-6">
            <img
              src="/images/nav-logo.png"
              alt="RPh Drughouse Logo"
              className="h-8 w-auto mb-4"
            />
            <h2 className="text-2xl font-black text-gray-900">
              {mode === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              {mode === 'login' ? 'Sign in to your account' : 'Join RPh Drughouse today'}
            </p>
          </div>

          {mode === 'login' ? (
            <LoginForm errors={errors} onSwitchToRegister={() => setMode('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  )
}