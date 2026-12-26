export function NewsletterForm() {
  return <form className="newsletter-form" name="air-fryer-passion-newsletter" method="POST" action="/merci-newsletter/" data-netlify="true" data-netlify-honeypot="website">
    <input type="hidden" name="form-name" value="air-fryer-passion-newsletter" />
    <label htmlFor="newsletter-email">Votre adresse email</label>
    <div className="newsletter-input-row"><input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder="votre@email.fr" required maxLength={254} /><button type="submit">Je m’inscris</button></div>
    <label className="newsletter-consent"><input name="consent" type="checkbox" value="oui" required /><span>J’accepte de recevoir par email les nouveautés Air Fryer Passion : recettes, conseils et livres. Je peux retirer mon accord à tout moment.</span></label>
    <input className="newsletter-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <p className="newsletter-privacy">Inscription enregistrée par Netlify Forms. L’envoi des emails n’est pas encore activé. <a href="/confidentialite/">Utilisation de votre adresse</a>.</p>
  </form>;
}
