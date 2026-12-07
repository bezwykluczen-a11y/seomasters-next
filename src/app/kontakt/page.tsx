'use client';
import { useState } from 'react';

export default function KontaktPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge">Skontaktuj się z nami</span>
            <h1>Porozmawiajmy o<br /><span className="highlight">Twoim projekcie</span></h1>
            <p>Odpowiadamy w ciągu 24 godzin. Bezpłatna konsultacja i wycena bez zobowiązań.</p>
          </div>
        </div>
      </section>

      <div className="page-wrapper">
        <div className="container">
          <div className="kontakt-grid">
            <div className="kontakt-info">
              <h2>Dane kontaktowe</h2>
              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div><strong>Dane firmy</strong><p>HBWA SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ<br />Św. Mikołaja 8 / 11, 50-125 Wrocław<br />KRS 0001093718 · NIP 8863032168</p></div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div><strong>Telefon</strong><p><a href="tel:+48536062842">+48 536 062 842</a></p></div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <div><strong>E-mail</strong><p><a href="mailto:biuro@seomasters.com.pl">biuro@seomasters.com.pl</a></p></div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <div><strong>Godziny pracy</strong><p>Pon–Pt: 8:00–17:00</p></div>
                </div>
              </div>
            </div>

            <div className="kontakt-form">
              <h2>Napisz do nas</h2>

              {status === 'sent' && (
                <div className="form-success">
                  ✅ Wiadomość wysłana! Odezwiemy się wkrótce.
                </div>
              )}

              {status === 'error' && (
                <div className="form-error">
                  ❌ Błąd wysyłania. Spróbuj ponownie lub napisz bezpośrednio na biuro@seomasters.com.pl
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <p className="form-privacy">Wysyłając formularz, przekazujesz dane administratorowi wskazanemu w <a href="/polityka-prywatnosci">Polityce prywatności</a>. Użyjemy ich, aby odpowiedzieć na Twoją wiadomość.</p>
                <div className="form-group">
                  <label htmlFor="name">Imię i nazwisko</label>
                  <input type="text" id="name" name="name" placeholder="Jan Kowalski" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Adres e-mail</label>
                  <input type="email" id="email" name="email" placeholder="jan@firma.pl" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Telefon (opcjonalnie)</label>
                  <input type="tel" id="phone" name="phone" placeholder="+48 500 000 000" />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Wiadomość</label>
                  <textarea id="message" name="message" rows={5} placeholder="Opisz swój projekt..." required></textarea>
                </div>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-submit"
                >
                  {status === 'sending' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
