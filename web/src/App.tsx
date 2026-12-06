import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, isConfigured, microsoftProvider } from './firebase';
import { hasAccess } from './access';

type State =
  | { kind: 'loading' }
  | { kind: 'signedOut'; error?: string }
  | { kind: 'denied' }
  | { kind: 'ready'; user: User };

export default function App() {
  const [state, setState] = useState<State>({ kind: 'loading' });

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, async (user) => {
      if (!user) return setState({ kind: 'signedOut' });
      if (await hasAccess()) return setState({ kind: 'ready', user });
      await signOut(auth!);
      setState({ kind: 'denied' });
    });
  }, []);

  if (!isConfigured) {
    return (
      <Shell>
        <p>Firebase isn't configured yet. Add the values from <code>web/.env.example</code>.</p>
      </Shell>
    );
  }

  const signIn = async () => {
    try {
      await signInWithPopup(auth!, microsoftProvider);
    } catch (e) {
      setState({ kind: 'signedOut', error: (e as Error).message });
    }
  };

  switch (state.kind) {
    case 'loading':
      return <Shell><p className="muted">Loading…</p></Shell>;
    case 'denied':
      return (
        <Shell>
          <p>This account doesn't have access to Lazyposter.</p>
          <button onClick={() => setState({ kind: 'signedOut' })}>Try another account</button>
        </Shell>
      );
    case 'signedOut':
      return (
        <Shell>
          <p className="muted">Private workspace. Sign in to continue.</p>
          <button onClick={signIn}>Sign in with Microsoft</button>
          {state.error && <p className="error">{state.error}</p>}
        </Shell>
      );
    case 'ready':
      return (
        <Shell>
          <p>Signed in as {state.user.displayName ?? state.user.email}.</p>
          <section className="card">
            <h2>Jobs</h2>
            <p className="muted">Jobs, uploads and prompt packs arrive in milestone 2.</p>
          </section>
          <button className="secondary" onClick={() => signOut(auth!)}>Sign out</button>
        </Shell>
      );
  }
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <header>
        <h1>Lazyposter</h1>
      </header>
      {children}
    </main>
  );
}
