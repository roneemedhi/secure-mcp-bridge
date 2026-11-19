import { useState, type FormEvent } from 'react';
import { useSignIn, useSignUp } from '@clerk/react';
import { ArrowRight, LoaderCircle, LockKeyhole } from 'lucide-react';
import { Link } from 'wouter';

const consoleUrl = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}/console`;

function AuthCard({
  mode,
  children,
}: {
  mode: 'sign-in' | 'sign-up';
  children: React.ReactNode;
}) {
  const isSignUp = mode === 'sign-up';
  return (
    <section className="w-full max-w-[440px] rounded-2xl border border-[#deded5] bg-[#fbfaf6] p-6 text-[#253044] shadow-[0_24px_70px_rgba(8,15,27,.28)] sm:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e6ede9] text-[#28785b]">
          <LockKeyhole size={18} aria-hidden="true" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-1 text-sm leading-5 text-[#697486]">
            {isSignUp ? 'Use your email address and a password.' : 'Sign in with your email and password.'}
          </p>
        </div>
      </div>
      {children}
      <p className="mt-6 border-t border-[#e5e3da] pt-5 text-center text-sm text-[#697486]">
        {isSignUp ? 'Already have an account? ' : 'New to field.works? '}
        <Link
          href={isSignUp ? '/sign-in' : '/sign-up'}
          className="font-semibold text-[#28785b] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28785b]"
        >
          {isSignUp ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </section>
  );
}

function AuthError({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-lg border border-[#e8c5be] bg-[#f9e9e5] px-3 py-2 text-sm text-[#8e3f38]">
      {message}
    </p>
  );
}

function EmailField({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
}) {
  return (
    <div>
      <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium text-[#39465a]">Email address</label>
      <input
        id="auth-email"
        name="email"
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        maxLength={320}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="h-11 w-full rounded-lg border border-[#d8d8cf] bg-white px-3 text-base text-[#253044] outline-none transition placeholder:text-[#8992a0] focus:border-[#28785b] focus:ring-2 focus:ring-[#28785b]/20 disabled:opacity-60"
      />
    </div>
  );
}

function PasswordField({
  value,
  onChange,
  disabled,
  confirmation = false,
  newPassword = false,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  confirmation?: boolean;
  newPassword?: boolean;
}) {
  const id = confirmation ? 'auth-password-confirmation' : 'auth-password';
  const label = confirmation ? 'Confirm password' : 'Password';
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#39465a]">{label}</label>
      <input
        id={id}
        name={confirmation ? 'passwordConfirmation' : 'password'}
        type="password"
        autoComplete={confirmation || newPassword ? 'new-password' : 'current-password'}
        required
        minLength={confirmation || newPassword ? 8 : undefined}
        maxLength={256}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className="h-11 w-full rounded-lg border border-[#d8d8cf] bg-white px-3 text-base text-[#253044] outline-none transition placeholder:text-[#8992a0] focus:border-[#28785b] focus:ring-2 focus:ring-[#28785b]/20 disabled:opacity-60"
      />
    </div>
  );
}

function SubmitButton({ label, busy }: { label: string; busy: boolean }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#28785b] px-4 text-sm font-bold text-white transition hover:bg-[#1d6249] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28785b] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {busy ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
      {busy ? 'Please wait…' : label}
    </button>
  );
}

export function EmailPasswordSignIn() {
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const busy = fetchStatus === 'fetching';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const result = await signIn.password({ identifier: email.trim(), password });
      if (result.error) {
        setError(result.error.message || 'Unable to sign in. Check your details and try again.');
        return;
      }
      if (signIn.status === 'complete') {
        await signIn.finalize();
        window.location.assign(consoleUrl);
        return;
      }
      setError('This account requires another verification step. Contact your administrator for help.');
    } catch {
      setError('Unable to sign in right now. Please try again shortly.');
    }
  }

  return (
    <AuthCard mode="sign-in">
      <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
        <EmailField value={email} onChange={setEmail} disabled={busy} />
        <PasswordField value={password} onChange={setPassword} disabled={busy} />
        {error && <AuthError message={error} />}
        <SubmitButton label="Sign in" busy={busy} />
      </form>
    </AuthCard>
  );
}

export function EmailPasswordSignUp() {
  const { signUp, fetchStatus } = useSignUp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [awaitingVerification, setAwaitingVerification] = useState(false);
  const [error, setError] = useState('');
  const busy = fetchStatus === 'fetching';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const result = await signUp.password({ emailAddress: email.trim(), password });
      if (result.error) {
        setError(result.error.message || 'Unable to create your account. Check your details and try again.');
        return;
      }
      if (signUp.status === 'complete') {
        await signUp.finalize();
        window.location.assign(consoleUrl);
        return;
      }

      const verification = await signUp.verifications.sendEmailCode();
      if (verification.error) {
        setError(verification.error.message || 'We could not send a verification code. Try again shortly.');
        return;
      }
      setAwaitingVerification(true);
    } catch {
      setError('Unable to create your account right now. Please try again shortly.');
    }
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const result = await signUp.verifications.verifyEmailCode({ code: verificationCode.trim() });
      if (result.error) {
        setError(result.error.message || 'That verification code could not be confirmed. Check it and try again.');
        return;
      }
      if (signUp.status === 'complete') {
        await signUp.finalize();
        window.location.assign(consoleUrl);
        return;
      }
      setError('Account setup needs additional information. Contact your administrator for help.');
    } catch {
      setError('Unable to verify this email right now. Please try again shortly.');
    }
  }

  return (
    <AuthCard mode="sign-up">
      {awaitingVerification ? (
        <form onSubmit={(event) => void handleVerify(event)} className="space-y-4">
          <p className="text-sm leading-6 text-[#536174]">
            Enter the email verification code sent to <strong className="break-all text-[#253044]">{email.trim()}</strong>.
          </p>
          <div>
            <label htmlFor="auth-verification-code" className="mb-1.5 block text-sm font-medium text-[#39465a]">Verification code</label>
            <input
              id="auth-verification-code"
              name="verificationCode"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              required
              maxLength={12}
              value={verificationCode}
              onChange={(event) => setVerificationCode(event.target.value.replace(/\D/g, ''))}
              disabled={busy}
              className="h-11 w-full rounded-lg border border-[#d8d8cf] bg-white px-3 font-mono text-base tracking-[.2em] text-[#253044] outline-none transition focus:border-[#28785b] focus:ring-2 focus:ring-[#28785b]/20 disabled:opacity-60"
              aria-describedby="verification-help"
            />
            <p id="verification-help" className="mt-1.5 text-xs text-[#697486]">Enter the code using the digits from the email.</p>
          </div>
          {error && <AuthError message={error} />}
          <SubmitButton label="Verify email" busy={busy} />
        </form>
      ) : (
        <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
          <EmailField value={email} onChange={setEmail} disabled={busy} />
          <PasswordField value={password} onChange={setPassword} disabled={busy} newPassword />
          <p className="text-xs leading-5 text-[#697486]">Use at least 8 characters. Your password is sent securely to the authentication provider and is not stored by this app.</p>
          {error && <AuthError message={error} />}
          <SubmitButton label="Create account" busy={busy} />
        </form>
      )}
    </AuthCard>
  );
}
