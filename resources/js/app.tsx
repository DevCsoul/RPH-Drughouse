import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import '../css/app.css'

createInertiaApp({
  title: (title) => (title ? `${title} — RPh Drughouse` : 'RPh Drughouse'),
  strictMode: true,
  resolve: (name) =>
    resolvePageComponent(
      `./Pages/${name}.tsx`,
      import.meta.glob<ResolvedComponent>('./Pages/**/*.tsx'),
    ),
  setup: ({ el, App, props }) => {
    if (!el) return
    createRoot(el).render(<App {...props} />)
  },
})
