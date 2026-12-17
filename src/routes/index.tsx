import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  CircleHelp,
  Eye,
  EyeOff,
  LockKeyhole,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { demoAccount, type PreviewAccount } from '@/lib/auth-preview'
import './vaultline.css'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [account, setAccount] = useState<PreviewAccount | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const help = useRef<HTMLDialogElement>(null)
  const focusHeading = useRef(false)
  const registering = mode === 'register'

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus()
      focusHeading.current = false
    }
  }, [mode, account])

  function changeMode(nextMode: 'login' | 'register') {
    if (account === null && mode === nextMode) return
    focusHeading.current = true
    setShowPassword(false)
    setNotice('')
    setAccount(null)
    setMode(nextMode)
  }

  function openPreview(user: PreviewAccount) {
    focusHeading.current = true
    setNotice('')
    setAccount(user)
    setShowPassword(false)
  }

  function submitPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = (form.elements.namedItem('vault-email') as HTMLInputElement).value.trim()
    const nameInput = form.elements.namedItem('vault-name') as HTMLInputElement | null
    const name = nameInput?.value.trim() ?? ''
    if (registering && !name) {
      setNotice('Enter a name that is not blank.')
      nameInput?.focus()
      return
    }
    form.reset()
    openPreview({ name: name || 'Preview member', email })
  }

  return (
    <div className="vault-site">
      <header className="vault-header">
        <div className="vault-wrap vault-nav">
          <a className="vault-brand" href="/" aria-label="Vaultline home">
            <span className="vault-logo"><ShieldCheck aria-hidden="true" /></span>Vaultline<span>.</span>
          </a>
          <button className="vault-help" onClick={() => help.current?.showModal()} type="button">
            <CircleHelp size={17} aria-hidden="true" /> About this preview
          </button>
        </div>
      </header>

      <main className="vault-wrap vault-main">
        <div className="vault-shell">
          <aside className="vault-hero" aria-label="About Vaultline">
            <div className="vault-kicker"><span /> THE SECURE LOGIN SYSTEM</div>
            <VaultIllustration />
            <div className="vault-hero-copy">
              <h2>Your account.<br /><em>Your keys.</em></h2>
              <p>A dedicated space to sign in, manage your access, and see when your session is active.</p>
            </div>
          </aside>

          <section className="vault-workspace" aria-labelledby="vault-title">
            <div className="vault-content" key={account ? 'account' : mode}>
              <div className="vault-badge">{account ? <Check aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}</div>
              <h1 ref={heading} tabIndex={-1} id="vault-title">
                {account ? 'Account overview' : registering ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="vault-subtitle">
                {account
                  ? 'Here’s what an active Vaultline session looks like.'
                  : registering
                    ? 'Enter sample details to preview registration.'
                    : 'Use sample details to explore your Vaultline account.'}
              </p>

              {account ? (
                <div className="vault-account">
                  <div className="vault-profile">
                    <span className="vault-avatar"><UserRound size={22} aria-hidden="true" /></span>
                    <div><strong>{account.name}</strong><span>{account.email}</span></div>
                  </div>
                  <dl className="vault-session">
                    <div><dt>Session</dt><dd><span className="vault-dot" /> Active preview</dd></div>
                    <div><dt>Account access</dt><dd>Simulated</dd></div>
                  </dl>
                  <Button type="button" className="vault-action" onClick={() => {
                    changeMode('login')
                    setNotice('You signed out of the preview.')
                  }}><LogOut aria-hidden="true" /> Sign out</Button>
                </div>
              ) : (
                <>
                  {notice && <p className={registering ? 'vault-error' : 'vault-notice'} role={registering ? 'alert' : 'status'}>{notice}</p>}
                  <form className="vault-form" onSubmit={submitPreview} autoComplete="off">
                    {registering && <div className="vault-field">
                      <label htmlFor="vault-name">Name</label>
                      <div className="vault-entry"><UserRound aria-hidden="true" size={17} />
                        <Input id="vault-name" placeholder="Morgan Lee" required maxLength={80} aria-invalid={notice ? true : undefined} onChange={() => setNotice('')} />
                      </div>
                    </div>}
                    <div className="vault-field">
                      <label htmlFor="vault-email">Email address</label>
                      <div className="vault-entry"><Mail aria-hidden="true" size={17} />
                        <Input id="vault-email" type="email" placeholder="you@example.com" required maxLength={254} />
                      </div>
                    </div>
                    <div className="vault-field">
                      <label htmlFor="vault-password">Password</label>
                      <div className="vault-entry vault-password"><LockKeyhole aria-hidden="true" size={17} />
                        <Input id="vault-password" type={showPassword ? 'text' : 'password'} placeholder="Enter a sample password" autoComplete="new-password" required minLength={registering ? 12 : undefined} maxLength={128} aria-describedby={registering ? 'vault-password-hint' : undefined} />
                        <button className="vault-eye" type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                        </button>
                      </div>
                      {registering && <p className="vault-hint" id="vault-password-hint">Use at least 12 characters.</p>}
                    </div>
                    <Button type="submit" className="vault-action">{registering ? 'Create preview account' : 'Sign in'} <ArrowRight aria-hidden="true" /></Button>
                  </form>
                  {!registering && <>
                    <div className="vault-divider"><span>OR EXPLORE WITHOUT DETAILS</span></div>
                    <Button type="button" variant="outline" className="vault-demo" onClick={() => openPreview(demoAccount)}>Try the demo <ArrowRight aria-hidden="true" /></Button>
                  </>}
                  <p className="vault-switch">
                    {registering ? 'Already on Vaultline?' : 'New to Vaultline?'}{' '}
                    <button type="button" onClick={() => changeMode(registering ? 'login' : 'register')}>{registering ? 'Back to sign in' : 'Create an account'}</button>
                  </p>
                </>
              )}
            </div>
          </section>
        </div>

        <footer className="vault-footer">
          <span><ShieldCheck size={16} aria-hidden="true" /> Vaultline / Account access</span>
          <span><span className="vault-dot" /> Interactive preview · use sample details only</span>
        </footer>
      </main>

      <dialog ref={help} className="vault-dialog" aria-labelledby="vault-help-title">
        <div className="vault-badge"><CircleHelp aria-hidden="true" /></div>
        <h2 id="vault-help-title">About this preview</h2>
        <p>Explore sign-in, registration, and sign-out. This preview doesn’t verify credentials, create an account, or send your form details to a server. Use made-up details or choose “Try the demo.”</p>
        <form method="dialog"><Button className="vault-action">Got it</Button></form>
      </dialog>
    </div>
  )
}

function VaultIllustration() {
  return (
    <svg className="vault-art" viewBox="0 0 400 270" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vault-metal" x1="137" y1="73" x2="242" y2="193" gradientUnits="userSpaceOnUse">
          <stop stopColor="#426f58" /><stop offset="1" stopColor="#173b2e" />
        </linearGradient>
        <radialGradient id="vault-halo" cx=".5" cy=".5" r=".5">
          <stop stopColor="#86b970" stopOpacity=".2" /><stop offset="1" stopColor="#86b970" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="130" r="127" fill="url(#vault-halo)" />
      <g stroke="#a9cfaa" opacity=".24">
        <path d="M19 130H381M200 8V252" strokeDasharray="2 5" />
        <circle cx="200" cy="130" r="112" strokeDasharray="2 5" />
        <circle cx="200" cy="130" r="92" />
        <circle cx="200" cy="130" r="74" />
        <path d="M20 95V77h18m342 18V77h-18M20 165v18h18m342-18v18h-18" />
        <path d="M61 130H37m326 0h-24M100 44h18m-9-9v18m173 160h18m-9-9v18" />
      </g>
      <path d="M275 77a92 92 0 0 1 15 37M125 183a92 92 0 0 1-15-37" stroke="#adcf90" strokeOpacity=".66" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="88" cy="130" r="3" fill="#c5eaa1" /><circle cx="312" cy="130" r="3" fill="#c5eaa1" />
      <circle cx="200" cy="18" r="2.5" fill="#c5eaa1" fillOpacity=".8" /><circle cx="200" cy="242" r="2.5" fill="#c5eaa1" fillOpacity=".8" />
      <path d="M200 61 251 82v41c0 33-21 56-51 71-30-15-51-38-51-71V82l51-21Z" fill="#0d291f" stroke="#6c9b78" />
      <path d="M200 71 242 88v35c0 27-15 47-42 61-27-14-42-34-42-61V88l42-17Z" fill="url(#vault-metal)" stroke="#abd092" strokeWidth="1.3" />
      <path d="M190 120v-7a10 10 0 0 1 20 0v7" stroke="#d9efbb" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="183" y="120" width="34" height="28" rx="6" stroke="#d9efbb" strokeWidth="2.6" />
      <path d="M200 132v5" stroke="#d9efbb" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}
