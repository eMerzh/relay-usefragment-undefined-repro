import { Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { RelayEnvironmentProvider } from 'react-relay'
import App from './App'
import { environment } from './environment'

// Note: StrictMode is intentionally NOT used here. With StrictMode enabled, React 19's
// double-mount in dev triggers this same bug on initial load (Relay disposes the query
// subscription on the first unmount, the store record gets GC'd, and the captured
// fragment ref in App's useState is stale on the second mount). That's a separate
// reproduction of the same root cause — but for a clear button-driven repro, we omit it.
createRoot(document.getElementById('root')!).render(
	<RelayEnvironmentProvider environment={environment}>
		<Suspense fallback={<div>Loading…</div>}>
			<App />
		</Suspense>
	</RelayEnvironmentProvider>,
)
