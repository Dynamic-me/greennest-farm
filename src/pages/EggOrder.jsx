import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import OptionSelect from '../components/OptionSelect.jsx';
import { contact } from '../data/site.js';
import { eggQuantityOptions, eggDisclaimers } from '../data/eggs.js';

const Arrow = () => (
  <svg className="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7-7" />
  </svg>
);

export default function EggOrder() {
  const [params] = useSearchParams();
  const initialQty = eggQuantityOptions.some(o => o.value === params.get('qty'))
    ? params.get('qty')
    : eggQuantityOptions[0].value;

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: initialQty,
    city: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const update = (k) => (e) => {
    setSubmitted(false);
    setForm(f => ({ ...f, [k]: e.target.value }));
  };
  const updateQuantity = (quantity) => {
    setSubmitted(false);
    setForm(f => ({ ...f, quantity }));
  };

  const quantityLabel = (eggQuantityOptions.find(o => o.value === form.quantity) || eggQuantityOptions[0]).label;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitted(false);

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      setError('Please fill in your name, email, phone and delivery address.');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError('Email service is not configured yet. Add the EmailJS values from the project setup instructions, then try again.');
      return;
    }

    setSending(true);

    const fullAddress = `${form.address}${form.city ? `, ${form.city}` : ''}`;

    const templateParams = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      animal: `Desi Eggs — ${quantityLabel}`,
      city: form.city || '—',
      notes: form.notes || '—',
      title: `Desi eggs order — ${quantityLabel} (Cash on Delivery)`,
      message:
        `I would like to order desi eggs.\n\n` +
        `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Phone / WhatsApp: ${form.phone}\n` +
        `Order: ${quantityLabel}\n` +
        `Delivery address: ${fullAddress}\n` +
        `Payment: Cash on Delivery\n\n` +
        `Notes: ${form.notes || '—'}`,
      to_email: contact.email,
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: templateParams,
        }),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || 'Email could not be sent.');
      }

      setSubmitted(true);
    } catch (err) {
      setError('We could not place the order right now. Please try again or contact us on WhatsApp.');
      console.error('Desi eggs order email failed:', err);
    } finally {
      setSending(false);
    }
  };

  return (
    <main>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Desi Eggs · Billing</p>
          <h1>Almost there. Your <em>desi eggs</em> are nearly on their way.</h1>
          <p className="lead">
            Tell us where to deliver and we will confirm your order by phone before dispatch.
          </p>
        </div>
      </header>

      <section className="booking" id="order">
        <div className="wrap booking-grid">
          <div>
            <p className="eyebrow">Before you order</p>
            <h2>Good to know.</h2>
            <p className="lead">A few honest notes about ordering desi eggs from our farm.</p>
            <ul className="r-list order-disclaimers">
              {eggDisclaimers.map(d => <li key={d}>{d}</li>)}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Your details</p>
            <h2>Delivery information.</h2>

            <form id="egg-order-form" className="form-grid order-form" onSubmit={onSubmit} noValidate>
              <div className="field">
                <label htmlFor="egg-name">Your name</label>
                <input id="egg-name" name="name" type="text" autoComplete="name"
                  placeholder="Full name" required value={form.name} onChange={update('name')} />
              </div>
              <div className="field">
                <label htmlFor="egg-email">Email address</label>
                <input id="egg-email" name="email" type="email" autoComplete="email"
                  placeholder="you@example.com" required value={form.email} onChange={update('email')} />
              </div>
              <div className="field">
                <label htmlFor="egg-phone">Phone / WhatsApp</label>
                <input id="egg-phone" name="phone" type="tel" autoComplete="tel"
                  placeholder="+92 3XX XXXXXXX" required value={form.phone} onChange={update('phone')} />
              </div>
              <div className="field">
                <label htmlFor="egg-quantity-trigger">Quantity</label>
                <OptionSelect
                  id="egg-quantity-trigger"
                  value={form.quantity}
                  onChange={updateQuantity}
                  options={eggQuantityOptions}
                  ariaLabel="Choose the number of eggs"
                />
                <input type="hidden" name="quantity" value={form.quantity} />
              </div>
              <div className="field">
                <label htmlFor="egg-city">City</label>
                <input id="egg-city" name="city" type="text" autoComplete="address-level2"
                  placeholder="e.g. Lahore" value={form.city} onChange={update('city')} />
              </div>
              <div className="field">
                <label htmlFor="egg-address">Delivery address</label>
                <input id="egg-address" name="address" type="text" autoComplete="street-address"
                  placeholder="House, street, area" required value={form.address} onChange={update('address')} />
              </div>
              <div className="field field--full">
                <label htmlFor="egg-notes">Notes (optional)</label>
                <textarea id="egg-notes" name="notes"
                  placeholder="Preferred delivery time, landmark, anything else…"
                  value={form.notes} onChange={update('notes')} />
              </div>

              <p className="cod-note field--full">Cash on Delivery service only</p>

              <div className="form-actions">
                <button type="submit" className="btn btn-gold" disabled={sending}>
                  {sending ? 'Placing Order…' : 'Place order'} <Arrow />
                </button>
                <span className={`form-note${error ? ' form-note--error' : ''}${submitted ? ' form-note--success' : ''}`}>
                  {error || (submitted
                    ? 'Order placed. We will call you to confirm delivery. Check your email for the confirmation.'
                    : `${quantityLabel} · pay in cash when it arrives.`)}
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
