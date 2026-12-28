import { LogOut, Moon, Sun } from 'lucide-react'
import { Outlet } from 'react-router'
import { Button } from '@/components/ui/button'
import { useLogout, useSession } from '@/features/auth/api'
import { useThemeStore } from '@/stores/theme'

export function AppLayout() {
  const { data: user } = useSession()
  const logout = useLogout()
  const { theme, toggle } = useThemeStore()

  return (
    <>
      <header className="border-b bg-card">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-1 px-4">
          <span className="mr-auto truncate font-medium">Hola, {user?.username}</span>
          <Button
            variant="ghost"
            size="icon"
            aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema oscuro'}
            onClick={toggle}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Cerrar sesión"
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            <LogOut />
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-8">
        <Outlet />
      </main>
    </>
  )
}
