'use client';

import { FormEvent, useState } from 'react';
import { CheckIcon, MailIcon } from '@/components/Icons';

const stepLabels = ['メール入力', '認証コード', '完了'];

export default function MailRegistration() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'done'>('email');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function sendOtp(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setStatus('');
    try {
      const response = await fetch('/mail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || '送信に失敗しました。');
      setStep('otp');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : '送信に失敗しました。');
    } finally { setBusy(false); }
  }

  async function verifyOtp(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setStatus('');
    try {
      const response = await fetch('/mail/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) throw new Error(data.error || '認証に失敗しました。');
      setStep('done');
      setStatus(data.status === 'dup' ? 'このアドレスは既に登録されています。' : 'メール登録が完了しました！明日からお届けします。');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : '認証に失敗しました。');
    } finally { setBusy(false); }
  }

  const current = step === 'email' ? 0 : step === 'otp' ? 1 : 2;

  return (
    <div className="mail-wrap">
      <header className="page-head">
        <span className="eyebrow">MAIL MAGAZINE</span>
        <h1>はとあげメール登録</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>毎日10時に「今日のはとあげ」をお届けします。</p>
      </header>

      <ol className="steps" aria-label="登録の進行状況">
        {stepLabels.map((label, index) => (
          <li key={label} className={index === current ? 'on' : index < current ? 'passed' : undefined} aria-current={index === current ? 'step' : undefined}>
            <span className="num">{index < current ? '✓' : index + 1}</span>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <section className="panel">
        {step === 'email' && (
          <form onSubmit={sendOtp} className="form">
            <label className="field">
              メールアドレス
              <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" />
            </label>
            <button type="submit" className="btn" disabled={busy}><MailIcon />{busy ? '送信中…' : '認証コードを送信'}</button>
          </form>
        )}
        {step === 'otp' && (
          <form onSubmit={verifyOtp} className="form">
            <p className="hint"><strong>{email}</strong> に届いた6桁の認証コードを入力してください。</p>
            <label className="field">
              認証コード
              <input className="otp-input" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="123456" />
            </label>
            <button type="submit" className="btn" disabled={busy}>{busy ? '確認中…' : '確認して登録'}</button>
          </form>
        )}
        {step === 'done' && (
          <div className="done-box" role="status">
            <div className="check"><CheckIcon /></div>
            <p className="msg-ok">{status}</p>
          </div>
        )}
        {step !== 'done' && status && <p role="alert" className="msg-error" style={{ marginTop: 14 }}>{status}</p>}
      </section>
    </div>
  );
}
