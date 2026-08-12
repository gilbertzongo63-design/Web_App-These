import React from 'react';

function HomePage({ onLoginClick }) {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="header-public">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">♻️</span>
            <span className="logo-text">EcoSort</span>
          </div>
          <nav className="nav-links">
            <a href="#how-it-works">Comment ça marche</a>
            <a href="#categories">Catégories</a>
            <a href="#technology">Technologie</a>
            <a href="#security">Sécurité</a>
          </nav>
          <div className="header-actions">
            <button className="btn-login" onClick={onLoginClick}>
              Connexion
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <div className="badge">INTELLIGENCE ARTIFICIELLE AU SERVICE DU CLIMAT</div>
          <h1>Tri intelligent de vos déchets avec l'IA</h1>
          <p>
            Simplifiez votre mission écologique grâce à la puissance de la vision par
            ordinateur. Identifiez, triez et valorisez vos déchets en un clin d'œil.
          </p>
          <button className="btn-primary" onClick={onLoginClick}>
            Accès Admin
          </button>
        </div>
        <div className="hero-visual">
          <div className="hero-illustration">
            <svg viewBox="0 0 540 320" role="img" aria-label="Illustration de bacs de recyclage">
              <defs>
                <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#0b1f1433" />
                </filter>
              </defs>
              <rect x="0" y="0" width="540" height="320" rx="28" fill="#dff5e5" />
              <rect x="20" y="20" width="500" height="280" rx="24" fill="#def9ee" />
              <g filter="url(#shadow)">
                <g transform="translate(70 55)">
                  <rect x="0" y="0" width="120" height="190" rx="24" fill="#fde68a" />
                  <path d="M 24 40 h 72 v 12 h -72 z" fill="#fcd34d" />
                  <path d="M 40 90 l 16 16 l 24 -24 l 16 16" stroke="#ffffff" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 60 60 l 24 38" stroke="#ffffff" strokeWidth="14" fill="none" strokeLinecap="round" />
                  <path d="M 40 110 l 24 38" stroke="#ffffff" strokeWidth="14" fill="none" strokeLinecap="round" />
                </g>
              </g>
              <g filter="url(#shadow)">
                <g transform="translate(210 40)">
                  <rect x="0" y="0" width="120" height="210" rx="24" fill="#fb923c" />
                  <path d="M 38 70 l 44 0" stroke="#ffffff" strokeWidth="18" strokeLinecap="round" />
                  <circle cx="60" cy="120" r="30" fill="none" stroke="#ffffff" strokeWidth="16" />
                  <path d="M 60 100 l 0 40" stroke="#ffffff" strokeWidth="16" strokeLinecap="round" />
                </g>
              </g>
              <g filter="url(#shadow)">
                <g transform="translate(350 50)">
                  <rect x="0" y="0" width="120" height="200" rx="24" fill="#6b7280" />
                  <path d="M 35 95 l 50 50 M 85 95 l -50 50" stroke="#ffffff" strokeWidth="16" strokeLinecap="round" />
                </g>
              </g>
              <text x="90" y="270" fontSize="24" fontWeight="700" fill="#111827">Recyclable</text>
              <text x="250" y="270" fontSize="24" fontWeight="700" fill="#111827">À vérifier</text>
              <text x="390" y="270" fontSize="24" fontWeight="700" fill="#111827">Résiduel</text>
            </svg>
          </div>
          <div className="hero-precision">
            <div className="confidence">✅ 96% Précision de reconnaissance IA</div>
          </div>
        </div>
      </section>

      {/* À propos Section */}
      <section className="about">
        <h2>À propos de EcoSort</h2>
        <p className="subtitle">
          Notre mission est de briser les barrières du recyclage en rendant le tri des déchets aussi simple
          qu'une simple photo. Nous combattons l'écologie citoyenne avec la technologie de pointe.
        </p>
        <div className="about-cards">
          <div className="about-card">
            <div className="icon">♻️</div>
            <h3>Simplicité</h3>
            <p>Plus besoin de chercher quel bac utiliser. Notre IA vous fait gagner du temps à chaque tri.</p>
          </div>
          <div className="about-card">
            <div className="icon">🌍</div>
            <h3>Écologie</h3>
            <p>Optimisez votre recyclage et réduisez votre empreinte carbone grâce à une valorisation précise des matériaux.</p>
          </div>
          <div className="about-card">
            <div className="icon">🎮</div>
            <h3>Gamification</h3>
            <p>Gagnez des points, débloquez des badges et comparrez votre impact écologique avec votre communauté locale.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="categories">
        <div className="section-header">
          <h2>Les 5 catégories de déchets</h2>
          <p>Maîtrisez le tri pour classer type de matériau avec guides interactifs.</p>
        </div>
        <div className="categories-grid">
          <div className="category-card">
            <div className="category-icon">🧴</div>
            <div className="category-info">
              <h3>Plastique</h3>
              <p>Emballages souples, bouteilles et contenants plastiques.</p>
            </div>
          </div>
          <div className="category-card">
            <div className="category-icon">🍾</div>
            <div className="category-info">
              <h3>Verre</h3>
              <p>Bouteilles, pots et bocaux en verre.</p>
            </div>
          </div>
          <div className="category-card">
            <div className="category-icon">🥫</div>
            <div className="category-info">
              <h3>Métal</h3>
              <p>Canettes, boîtes métalliques et objets en acier.</p>
            </div>
          </div>
          <div className="category-card">
            <div className="category-icon">📦</div>
            <div className="category-info">
              <h3>Papier/Carton</h3>
              <p>Journaux, cartons et emballages en papier.</p>
            </div>
          </div>
          <div className="category-card">
            <div className="category-icon">❓</div>
            <div className="category-info">
              <h3>Autres</h3>
              <p>Objets mixtes, composites et matériaux difficiles à trier.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="how-it-works">
        <h2>Comment ça marche</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Prendre une photo</h3>
            <p>Utilisez l'application pour capturer l'objet à trier.</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Analyse IA</h3>
            <p>Notre moteur Vision identifie instantanément les composantes.</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Ti recommande</h3>
            <p>L'app vous indique le bac approprié et les consignes locales.</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Historique</h3>
            <p>Suivez vos progrès et l'impact total de vos actions.</p>
          </div>
        </div>
      </section>

      {/* Technology & Security */}
      <div id="security" />
      <section id="technology" className="features">
        <div className="feature">
          <div className="feature-icon">🤖</div>
          <h3>Technologie Vision</h3>
          <p>Vision par ordinateur + OCR de pointe pour une reconnaissance ultra-précise des longs de recyclage et des types de plastiques.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">🔒</div>
          <h3>Sécurité</h3>
          <p>Données protégées et anonymisées. Nous respectons que les mentions nécessaires à l'amélioration du service.</p>
        </div>
        <div className="feature">
          <div className="feature-icon">♿</div>
          <h3>Accessibilité</h3>
          <p>Gratuit, simple et concis pour tous. Une interface intuitive accessible même aux plus jeunes.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Prêt à transformer vos habitudes de tri ?</h2>
        <p>Rejoignez plus de 50 000 utilisateurs engagés pour une planète plus propre. L'application est disponible gratuitement dès maintenant.</p>
        <div className="cta-buttons">
          <a className="btn-primary-large" href="/api/uploads/ecosort.apk" download style={{textDecoration: 'none'}}>
            Télécharger
          </a>
          <a className="btn-secondary-large" href="#technology" style = {{textDecoration: 'none'}}>
            En savoir plus
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">♻️</span>
              <span>EcoSort</span>
            </div>
            <p>Pionnière de l'économie circulaire grâce à l'intelligence artificielle. Ensemble, rendons le tri universel.</p>
          </div>
          <div className="footer-section">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#how-it-works">À propos</a></li>
              <li><a href="#categories">FAQ</a></li>
              <li><a href="#technology">Technologie</a></li>
              <li><a href="#security">Partenariats</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Politique de confidentialité</a></li>
              <li><a href="#terms">Conditions d'utilisation</a></li>
              <li><a href="#support">Support de durabilité</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="mailto:contact@ecosort.io">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{marginRight: 6, verticalAlign: 'middle'}}>
                    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/>
                  </svg>
                  contact@ecosort.io
                </a>
              </li>
              <li>
                <a href="https://wa.me/22666812634" target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" style={{marginRight: 6, verticalAlign: 'middle'}}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp 24/7
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 EcoSort. Pioneering circular economy through AI.</p>
          <p>Eco-friendly Hosted • France</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
