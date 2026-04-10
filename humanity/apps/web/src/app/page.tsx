export default function HomePage() {
  return (
    <>
      {/* Custom cursor */}
      <div className="cursor" aria-hidden="true" />

      <div id="app">
        <main id="main" className="main flex flex-col">

          {/* ═══════════════════════════════════════════
              HEADER
          ═══════════════════════════════════════════ */}
          <header className="site-header" role="banner">
            <div className="header-inner">

              {/* Logo */}
              <a href="/" className="logo" title="The Forge — Accueil" aria-label="Retour à l'accueil">
                <svg width="45" height="45" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="8" y="22" width="29" height="13" rx="2" fill="currentColor" />
                  <rect x="15" y="11" width="15" height="13" rx="2" fill="currentColor" />
                  <rect x="20" y="7"  width="5"  height="6"  rx="1" fill="currentColor" />
                </svg>
              </a>

              {/* Primary nav icons */}
              <nav className="header-nav" aria-label="Navigation principale">
                <a href="/explorer" title="Explorer les projets" className="nav-icon-link" aria-label="Explorer">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="10" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="1" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span className="nav-tooltip">Explorer</span>
                </a>
                <a href="/forger" title="Publier un projet" className="nav-icon-link" aria-label="Forger">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M10 3L14 7L7 14L3 10L10 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M2 15L5 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M11 1L16 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span className="nav-tooltip">Forger</span>
                </a>
                <a href="/mirror" title="Mirror Preview" className="nav-icon-link" aria-label="Mirror Preview">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M1 8.5C1 8.5 4 3 8.5 3C13 3 16 8.5 16 8.5C16 8.5 13 14 8.5 14C4 14 1 8.5 1 8.5Z" stroke="currentColor" strokeWidth="1.4" />
                    <circle cx="8.5" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span className="nav-tooltip">Mirror</span>
                </a>
                <a href="/lab" title="Discussion Lab" className="nav-icon-link" aria-label="Discussion Lab">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M2 2H15V11H9L5 15V11H2V2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M5 6H12M5 8.5H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  <span className="nav-tooltip">Lab</span>
                </a>
                <button className="open-mega-menu" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mega-menu">
                  <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M17.25 14.74H0.75M17.25 9.94H6.75M6.75 2.26H17.25M0.75 7.06H17.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </nav>
            </div>
          </header>

          {/* ═══════════════════════════════════════════
              MEGA MENU
          ═══════════════════════════════════════════ */}
          <nav id="mega-menu" className="mega-menu" role="dialog" aria-label="Menu principal" aria-hidden="true">
            <div className="mega-menu__top">
              <a href="/dashboard" title="Mon espace Forgeron" className="btn btn--outline">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M9 18C13.9706 18 18 13.9706 18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18ZM9 5C7.34315 5 6 6.34315 6 8C6 9.65685 7.34315 11 9 11C10.6569 11 12 9.65685 12 8C12 6.34315 10.6569 5 9 5ZM4.5 15C4.5 13 6.5 11.5 9 11.5C11.5 11.5 13.5 13 13.5 15H4.5Z" fill="currentColor" />
                </svg>
                Mon espace
              </a>
              <button className="btn btn--outline switch-dark-mode" aria-label="Basculer le mode sombre">
                <svg className="icon-moon" width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M13.19 12.82C14.92 13.17 16.72 13.01 18.35 12.35C17.68 14.02 16.53 15.45 15.04 16.46C13.55 17.46 11.8 18 10 18C7.91 17.99 5.89 17.27 4.28 15.94C2.66 14.61 1.57 12.76 1.17 10.71C0.77 8.65 1.1 6.53 2.1 4.69C3.1 2.86 4.71 1.43 6.65 0.65C5.99 2.28 5.83 4.08 6.18 5.81C6.53 7.53 7.38 9.12 8.63 10.37C9.88 11.62 11.47 12.47 13.19 12.82Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <svg className="icon-sun" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M10 1V2M10 18V19M19 10H18M2 10H1M16.36 16.36L15.66 15.66M4.34 4.34L3.64 3.64M16.36 3.64L15.66 4.34M4.34 15.66L3.64 16.36M14 10C14 12.21 12.21 14 10 14C7.79 14 6 12.21 6 10C6 7.79 7.79 6 10 6C12.21 6 14 7.79 14 10Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Dark mode</span>
              </button>
            </div>

            <div className="mega-menu__body">
              <div className="mega-menu__nav">
                <span className="mega-menu__title">Menu</span>
                <ul className="mega-menu__list" role="list">
                  <li className="has-submenu">
                    <button className="submenu-toggle" aria-expanded="false">
                      Explorer
                      <svg className="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <ul className="submenu" role="list">
                      <li><a href="/explorer">Tous les projets</a></li>
                      <li><a href="/explorer?cat=design">Design</a></li>
                      <li><a href="/explorer?cat=dev">Développement</a></li>
                      <li><a href="/explorer?cat=motion">Motion</a></li>
                      <li><a href="/explorer?cat=branding">Branding</a></li>
                      <li><a href="/explorer?cat=fullstack">Full Stack</a></li>
                    </ul>
                  </li>
                  <li className="has-submenu">
                    <button className="submenu-toggle" aria-expanded="false">
                      Forger
                      <svg className="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <ul className="submenu" role="list">
                      <li><a href="/forger/new">Publier un projet</a></li>
                      <li><a href="/dashboard/projects">Mes projets</a></li>
                      <li><a href="/forger/licences">Licences</a></li>
                      <li><a href="/dashboard/stats">Statistiques</a></li>
                      <li><a href="/pricing">Tarifs</a></li>
                    </ul>
                  </li>
                  <li className="has-submenu">
                    <button className="submenu-toggle" aria-expanded="false">
                      Mirror Preview
                      <svg className="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <ul className="submenu" role="list">
                      <li><a href="/mirror">Preview live</a></li>
                      <li><a href="/mirror/sandbox">Sandbox</a></li>
                      <li><a href="/mirror/fork">Forker un projet</a></li>
                    </ul>
                  </li>
                  <li className="has-submenu">
                    <button className="submenu-toggle" aria-expanded="false">
                      Discussion Lab
                      <svg className="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <ul className="submenu" role="list">
                      <li><a href="/lab">Discussions</a></li>
                      <li><a href="/lab/forge-with-me">Forge with me</a></li>
                      <li><a href="/lab/annotations">Annotations ligne par ligne</a></li>
                    </ul>
                  </li>
                  <li className="has-submenu">
                    <button className="submenu-toggle" aria-expanded="false">
                      La plateforme
                      <svg className="chevron" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </button>
                    <ul className="submenu" role="list">
                      <li><a href="/about">À propos</a></li>
                      <li><a href="/about/manifeste">Manifeste</a></li>
                      <li><a href="/roadmap">Roadmap</a></li>
                      <li><a href="/blog">Blog</a></li>
                      <li><a href="/pricing">Tarifs</a></li>
                    </ul>
                  </li>
                  <li><a href="/contact">Contact</a></li>
                </ul>
              </div>

              {/* Featured article card */}
              <aside className="mega-menu__featured" aria-label="Article en vedette">
                <article className="featured-card">
                  <a href="/blog/humanity-experience-three-js-naissance-the-forge"
                     title="Humanity : l'expérience Three.js qui a donné naissance à The Forge">
                    <img src="https://www.latelier-conceptionweb.com/app/uploads/2026/01/Group-1037-300x285.png"
                         alt="Humanity — expérience Three.js The Forge"
                         loading="lazy" width="265" height="422" />
                    <div className="featured-card__content">
                      <p className="featured-card__title">
                        Humanity : l&apos;expérience Three.js qui a donné naissance à The Forge
                      </p>
                      <span className="tag">Inside</span>
                    </div>
                  </a>
                </article>
              </aside>
            </div>
          </nav>

          {/* Mega menu overlay */}
          <div className="menu-overlay" aria-hidden="true" />

          {/* ═══════════════════════════════════════════
              FLOATING BUTTONS
          ═══════════════════════════════════════════ */}
          <div className="floating-actions">
            <button className="open-contact btn btn--dark" aria-label="Rejoindre The Forge" aria-expanded="false" aria-controls="contact-volet">
              <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 6L12 11L4 6H20ZM4 18V8L12 13L20 8V18H4Z" fill="currentColor" />
              </svg>
              <span className="floating-actions__label">Rejoindre la forge</span>
            </button>
            <button className="open-mega-menu open-mega-menu--mobile" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mega-menu">
              <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M17.25 14.74H0.75M17.25 9.94H6.75M6.75 2.26H17.25M0.75 7.06H17.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* ═══════════════════════════════════════════
              CONTACT PANEL
          ═══════════════════════════════════════════ */}
          <aside id="contact-volet" className="contact-panel" role="complementary" aria-label="Formulaire d'inscription" aria-hidden="true">
            <div className="contact-panel__inner">
              <h2 className="contact-panel__title">Rejoindre la forge</h2>
              <form className="contact-form" action="/api/contact" method="post" noValidate>
                <div className="form-row form-row--split">
                  <div className="form-field">
                    <label htmlFor="civilite" className="sr-only">Civilité</label>
                    <select id="civilite" name="civilite" className="form-select">
                      <option value="Mme">Mme</option>
                      <option value="Mr">Mr</option>
                    </select>
                  </div>
                  <div className="form-field form-field--grow">
                    <label htmlFor="firstname" className="sr-only">Prénom</label>
                    <input type="text" id="firstname" name="firstname" placeholder="Prénom*" required className="form-input" maxLength={400} />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="lastname" className="sr-only">Nom</label>
                  <input type="text" id="lastname" name="lastname" placeholder="Nom*" required className="form-input" maxLength={400} />
                </div>
                <div className="form-field">
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input type="email" id="email" name="email" placeholder="Email*" required className="form-input" maxLength={400} />
                </div>
                <div className="form-row form-row--split">
                  <div className="form-field form-field--grow">
                    <label htmlFor="tel" className="sr-only">Téléphone</label>
                    <input type="tel" id="tel" name="tel" placeholder="Téléphone" className="form-input" maxLength={400} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="object" className="sr-only">Je suis</label>
                    <select id="object" name="object" className="form-select">
                      <option value="Forgeron">Forgeron</option>
                      <option value="Acquéreur">Acquéreur</option>
                      <option value="Les deux">Les deux</option>
                      <option value="Recruteur">Recruteur</option>
                    </select>
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea id="message" name="message" placeholder="Décrivez votre projet ou votre besoin…" className="form-textarea" rows={5} maxLength={2000} />
                </div>
                <div className="form-field form-field--checkbox">
                  <label className="form-checkbox-label">
                    <input type="checkbox" name="rgpd" required className="form-checkbox" />
                    <span>J&apos;accepte que mes données soient utilisées pour traiter ma demande d&apos;accès à la plateforme.</span>
                  </label>
                </div>
                <button type="submit" className="btn btn--primary btn--full">Envoyer</button>
                <div className="form-feedback" role="status" aria-live="polite" />
              </form>
            </div>
          </aside>

          {/* ═══════════════════════════════════════════
              PAGE CONTENT
          ═══════════════════════════════════════════ */}
          <div className="content-modules">

            {/* HERO */}
            <section className="hero-section" aria-labelledby="hero-heading">
              <div className="hero-section__inner">
                <div className="hero-logo-svg" aria-label="THE FORGE">
                  <svg viewBox="0 0 381 192" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="logo-text">
                    <path d="M121.241 0.00390625V139H87.3834V81.7779H34.7154V139H0.857422V0.00390625H34.7154V54.4539H87.3834V0.00390625H121.241Z" fill="currentColor" />
                    <path d="M249.832 81.9759C249.832 85.1439 249.634 88.4439 249.238 91.8759H172.612C173.14 98.7399 175.318 104.02 179.146 107.716C183.106 111.28 187.924 113.062 193.6 113.062C202.048 113.062 207.922 109.498 211.222 102.37H247.258C245.41 109.63 242.044 116.164 237.16 121.972C232.408 127.78 226.402 132.334 219.142 135.634C211.882 138.934 203.764 140.584 194.788 140.584C183.964 140.584 174.328 138.274 165.88 133.654C157.432 129.034 150.832 122.434 146.08 113.854C141.328 105.274 138.952 95.2419 138.952 83.7579C138.952 72.2739 141.262 62.2419 145.882 53.6619C150.634 45.0819 157.234 38.4819 165.682 33.8619C174.13 29.2419 183.832 26.9319 194.788 26.9319C205.48 26.9319 214.984 29.1759 223.3 33.6639C231.616 38.1519 238.084 44.5539 242.704 52.8699C247.456 61.1859 249.832 70.8879 249.832 81.9759ZM215.182 73.0659C215.182 67.2579 213.202 62.6379 209.242 59.2059C205.282 55.7739 200.332 54.0579 194.392 54.0579C188.716 54.0579 183.898 55.7079 179.938 59.0079C176.11 62.3079 173.734 66.9939 172.81 73.0659H215.182Z" fill="currentColor" />
                    <path d="M380.553 28.5159L311.253 191.47H274.821L300.165 135.238L255.219 28.5159H293.037L318.579 97.6179L343.923 28.5159H380.553Z" fill="currentColor" />
                  </svg>
                </div>
                <div className="hero-content">
                  <div className="hero-text">
                    <p>The Forge est la plateforme où designers et développeurs publient, prévisualisent en live et collaborent sur leurs projets numériques. Showcase, marketplace et espace de discussion — tout en un.</p>
                  </div>
                  <div className="hero-actions">
                    <button className="btn btn--outline btn-popup" aria-controls="popup-about">Découvrir</button>
                  </div>
                </div>
              </div>

              {/* POPUP: About The Forge */}
              <div id="popup-about" className="popup" role="dialog" aria-modal={true} aria-labelledby="popup-about-title" aria-hidden="true">
                <div className="popup__inner">
                  <button className="popup__close" aria-label="Fermer la popup">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <h1 id="popup-about-title" className="popup__title">The Forge —<br />Pour les créatifs</h1>
                  <div className="popup__body">
                    <div className="popup__col">
                      <h2>Une plateforme pensée par et pour les créatifs</h2>
                      <p>The Forge est née d&apos;un constat simple : les portfolios statiques ne rendent pas justice aux projets vivants. Ici, chaque Forgeron publie son travail avec un Mirror Preview — un environnement live, interactif, partageable par URL. Votre projet tourne dans le navigateur de l&apos;acquéreur sans qu&apos;il installe quoi que ce soit.</p>
                    </div>
                    <div className="popup__col">
                      <h2>Showcase, Marketplace et Collaboration</h2>
                      <p>Que vous soyez designer, développeur, motion designer ou étudiant, The Forge vous offre trois modes : publier et monétiser votre travail, explorer et acquérir des projets, ou collaborer via le Discussion Lab — avec annotations ligne par ligne et fil de discussion privé.</p>
                    </div>
                  </div>
                  <div className="popup__actions">
                    <button className="open-contact btn btn--outline">Nous rejoindre</button>
                    <a href="/about" className="btn btn--outline">En savoir plus</a>
                  </div>
                </div>
              </div>
            </section>

            {/* REFS SCROLL — Row 1 */}
            <section className="refs-scroll refs-scroll--forward" aria-labelledby="refs-1-heading">
              <h2 id="refs-1-heading" className="sr-only">Projets mis en avant</h2>
              <div className="refs-scroll__track">
                <a href="/explorer/orbital-dashboard" className="ref-card" title="Orbital Dashboard">
                  <img src="/assets/images/projects/project-1.jpg" alt="Interface de contrôle Orbital Dashboard" loading="eager" width={480} height={455} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Karim B.</p>
                    <p className="ref-card__title">Orbital Dashboard — Interface de contrôle pour données satellites</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">UI Design</span>
                      <span className="tag tag--light">React</span>
                      <span className="tag tag--light">Data Viz</span>
                      <span className="tag tag--light">Application web</span>
                    </div>
                  </div>
                </a>
                <a href="/explorer/type-specimen" className="ref-card" title="Type Specimen">
                  <img src="/assets/images/projects/project-2.jpg" alt="Spécimen typographique interactif" loading="lazy" width={480} height={480} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Sona M.</p>
                    <p className="ref-card__title">Type Specimen — Spécimen interactif pour fonderie indépendante</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">Typography</span>
                      <span className="tag tag--light">Three.js</span>
                      <span className="tag tag--light">Branding</span>
                    </div>
                  </div>
                </a>
                <a href="/explorer/terra-ecommerce" className="ref-card" title="Terra E-Commerce">
                  <img src="/assets/images/projects/project-3.jpg" alt="Refonte e-commerce Terra" loading="lazy" width={480} height={480} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Léa T.</p>
                    <p className="ref-card__title">Terra — Refonte d&apos;une boutique éco-responsable</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">UX Design</span>
                      <span className="tag tag--light">Next.js</span>
                      <span className="tag tag--light">E-commerce</span>
                    </div>
                  </div>
                </a>
              </div>
            </section>

            {/* ABOUT SECTION */}
            <section className="text-section" aria-labelledby="about-heading">
              <div className="text-section__inner text-section__inner--row">
                <span className="text-section__label" aria-hidden="true">Forge</span>
                <div className="text-section__content">
                  <h2 id="about-heading">Votre portfolio vivant</h2>
                  <p>The Forge est la première plateforme qui transforme vos projets statiques en expériences interactives. Grâce au Mirror Preview, votre code tourne directement dans le navigateur de l&apos;acquéreur — sans installation, sans friction. Publiez, définissez votre licence, et laissez votre travail parler pour vous.</p>
                  <div className="text-section__actions">
                    <button className="btn btn--outline btn-popup" aria-controls="popup-agency">En savoir plus</button>
                  </div>
                </div>
              </div>

              {/* POPUP: Discover The Forge */}
              <div id="popup-agency" className="popup" role="dialog" aria-modal={true} aria-labelledby="popup-agency-title" aria-hidden="true">
                <div className="popup__inner">
                  <button className="popup__close" aria-label="Fermer la popup">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </button>
                  <h2 id="popup-agency-title" className="popup__title">La plateforme<br />The Forge</h2>
                  <div className="popup__body">
                    <div className="popup__col">
                      <h3>Trois rôles, une seule plateforme</h3>
                      <p>Forgeron, Acquéreur ou Apprenti — The Forge s&apos;adapte à votre profil. Le Forgeron publie et monétise. L&apos;Acquéreur explore, teste en live et achète des accès. L&apos;Apprenti fork un projet, le modifie dans le Sandbox, et publie sa propre version.</p>
                    </div>
                    <div className="popup__col">
                      <h3>Discussion Lab — La collaboration réinventée</h3>
                      <p>Annoter ligne par ligne, ouvrir un fil privé, proposer une collaboration formelle via &quot;Forge with me&quot; — le Discussion Lab transforme chaque projet en espace de co-création. Plus de longs emails ni de fichiers partagés.</p>
                    </div>
                  </div>
                  <div className="popup__actions">
                    <button className="open-contact btn btn--outline">Rejoindre</button>
                    <a href="/about" className="btn btn--outline">Le manifeste</a>
                  </div>
                </div>
              </div>
            </section>

            {/* VIDEO SECTION */}
            <section className="video-section" aria-label="Démonstration de la plateforme The Forge">
              <div className="video-wrapper">
                <button className="video-play-btn" aria-label="Lancer la démo de The Forge">
                  <svg width="65" height="66" viewBox="0 0 65 66" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M32.5 57.54C45.96 57.54 56.88 46.63 56.88 33.17C56.88 19.71 45.96 8.79 32.5 8.79C19.04 8.79 8.13 19.71 8.13 33.17C8.13 46.63 19.04 57.54 32.5 57.54ZM30.25 25.84L39.37 30.79C41.25 31.81 41.25 34.52 39.37 35.55L30.25 40.5C28.45 41.48 26.25 40.17 26.25 38.12V28.22C26.25 26.17 28.45 24.86 30.25 25.84Z" fill="currentColor" />
                  </svg>
                </button>
                <video className="video-player" preload="none" poster="/assets/images/demo-poster.jpg" aria-label="Vidéo de démonstration — The Forge Platform Tour">
                  <source src="/assets/videos/the-forge-demo.mp4" type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos HTML5.
                </video>
              </div>
            </section>

            {/* TAGLINE */}
            <section className="tagline-section" aria-labelledby="tagline">
              <blockquote id="tagline" className="tagline">
                <a href="/about" className="tagline__link">Nous</a>
                {' '}
                <a href="/forger" className="tagline__link">publions</a>,
                {' '}
                <a href="/mirror" className="tagline__link">préviewons</a>
                {' '}et{' '}
                <a href="/lab" className="tagline__link">collaborons</a>
                {' '}vos{' '}
                <a href="/explorer" className="tagline__link">projets</a>
                {' '}numériques.
              </blockquote>
            </section>

            {/* REFS SCROLL — Row 2 */}
            <section className="refs-scroll refs-scroll--reverse" aria-labelledby="refs-2-heading">
              <h2 id="refs-2-heading" className="sr-only">Plus de projets forgés</h2>
              <div className="refs-scroll__track">
                <a href="/explorer/motion-lexique" className="ref-card" title="Motion Lexique">
                  <img src="/assets/images/projects/project-4.jpg" alt="Motion Lexique" loading="lazy" width={480} height={480} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Yann P.</p>
                    <p className="ref-card__title">Motion Lexique — Encyclopédie animée des principes du motion design</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">Motion</span>
                      <span className="tag tag--light">GSAP</span>
                      <span className="tag tag--light">Outil pédagogique</span>
                    </div>
                  </div>
                </a>
                <a href="/explorer/atlas-sonore" className="ref-card" title="Atlas Sonore">
                  <img src="/assets/images/projects/project-5.jpg" alt="Atlas Sonore" loading="lazy" width={480} height={455} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Amara D.</p>
                    <p className="ref-card__title">Atlas Sonore — Cartographie interactive de sons du monde</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">WebAudio</span>
                      <span className="tag tag--light">Mapbox</span>
                      <span className="tag tag--light">Application web</span>
                    </div>
                  </div>
                </a>
                <a href="/explorer/forge-starter-kit" className="ref-card" title="Forge Starter Kit">
                  <img src="/assets/images/projects/project-6.jpg" alt="Forge Starter Kit" loading="lazy" width={480} height={480} />
                  <div className="ref-card__overlay">
                    <p className="ref-card__client">Baptiste R.</p>
                    <p className="ref-card__title">Forge Starter Kit — Boilerplate opinionated Next.js + Supabase</p>
                    <div className="ref-card__tags">
                      <span className="tag tag--light">Next.js</span>
                      <span className="tag tag--light">Supabase</span>
                      <span className="tag tag--light">Open Source</span>
                    </div>
                  </div>
                </a>
              </div>
            </section>

            {/* PLATFORM SECTION */}
            <section className="text-section" aria-labelledby="platform-heading">
              <div className="text-section__inner text-section__inner--row-reverse">
                <span className="text-section__label" aria-hidden="true">Mirror</span>
                <div className="text-section__content">
                  <h2 id="platform-heading">Mirror Preview : votre projet tourne en live</h2>
                  <p>Fini les screenshots et les liens Figma inaccessibles. Le Mirror utilise la technologie WebContainers pour exécuter votre projet directement dans le navigateur — sans installation, sans configuration. Un lien suffit.</p>
                  <p>Définissez votre licence (Gratuit, Freemium ou Premium), choisissez ce que vous exposez, et monétisez votre travail à votre rythme. Vous gardez 100% de vos revenus.</p>
                  <div className="text-section__actions">
                    <button className="open-contact btn btn--outline">Commencer</button>
                    <a href="/mirror" className="btn btn--outline">Voir le Mirror</a>
                  </div>
                </div>
              </div>
            </section>

            {/* ANIMATED HEADLINE */}
            <section className="animated-headline-section" aria-label="Accroche The Forge">
              <h2 className="animated-headline" aria-label="Plateforme créative, collaborative, et ouverte.">
                <span className="word" aria-hidden="true">
                  {'Plateforme'.split('').map((l, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{l}</span>)}
                </span>
                {' '}
                <span className="word" aria-hidden="true">
                  {'créative,'.split('').map((l, i) => <span key={i} style={{ '--i': i + 10 } as React.CSSProperties}>{l}</span>)}
                </span>
                {' '}
                <span className="word" aria-hidden="true">
                  {'collaborative,'.split('').map((l, i) => <span key={i} style={{ '--i': i + 20 } as React.CSSProperties}>{l}</span>)}
                </span>
                {' '}
                <span className="word" aria-hidden="true">
                  {'et'.split('').map((l, i) => <span key={i} style={{ '--i': i + 35 } as React.CSSProperties}>{l}</span>)}
                </span>
                {' '}
                <span className="word" aria-hidden="true">
                  {'ouverte.'.split('').map((l, i) => <span key={i} style={{ '--i': i + 38 } as React.CSSProperties}>{l}</span>)}
                </span>
              </h2>
            </section>

            {/* PARTNERS */}
            <section className="partners-section" aria-labelledby="partners-heading">
              <h2 id="partners-heading" className="section-title">
                Forgé avec les meilleurs <br />outils du marché
              </h2>
              <div className="partners-grid" role="list" aria-label="Stack technologique">
                {[
                  { src: '/assets/images/logos/figma.svg',      alt: 'Figma'       },
                  { src: '/assets/images/logos/vercel.svg',     alt: 'Vercel'      },
                  { src: '/assets/images/logos/supabase.svg',   alt: 'Supabase'    },
                  { src: '/assets/images/logos/cloudflare.svg', alt: 'Cloudflare'  },
                  { src: '/assets/images/logos/stackblitz.svg', alt: 'StackBlitz'  },
                  { src: '/assets/images/logos/framer.svg',     alt: 'Framer'      },
                  { src: '/assets/images/logos/nextjs.svg',     alt: 'Next.js'     },
                  { src: '/assets/images/logos/resend.svg',     alt: 'Resend'      },
                  { src: '/assets/images/logos/tailwind.svg',   alt: 'Tailwind CSS'},
                  { src: '/assets/images/logos/threejs.svg',    alt: 'Three.js'    },
                  { src: '/assets/images/logos/typescript.svg', alt: 'TypeScript'  },
                  { src: '/assets/images/logos/railway.svg',    alt: 'Railway'     },
                ].map(({ src, alt }) => (
                  <div key={alt} role="listitem" className="partner-logo">
                    <img src={src} alt={alt} loading="lazy" width={86} height={76} />
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className="faq-section" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="section-title">
                Questions fréquentes sur The Forge
              </h2>
              <dl className="faq-list">
                {[
                  {
                    id: 'faq-1',
                    q: 'Qui peut publier sur The Forge ?',
                    a: 'Tout créatif — designer, développeur, motion designer ou étudiant — peut créer un compte Forgeron et publier ses projets. La plateforme est ouverte à tous les niveaux, du side-project au projet professionnel.',
                  },
                  {
                    id: 'faq-2',
                    q: 'Comment fonctionne le Mirror Preview ?',
                    a: 'Le Mirror utilise la technologie WebContainers de StackBlitz pour exécuter votre code directement dans le navigateur. Vous obtenez un environnement live, partageable par URL, sans aucune configuration serveur.',
                  },
                  {
                    id: 'faq-3',
                    q: 'Quels types de licences puis-je appliquer à mes projets ?',
                    a: 'Trois niveaux : Gratuit (accès libre), Freemium (aperçu partiel) et Premium (accès complet sur paiement). Vous gardez le contrôle total sur la monétisation de votre travail et fixez vous-même votre prix.',
                  },
                  {
                    id: 'faq-4',
                    q: 'Qu\'est-ce que le "Forge with me" ?',
                    a: '"Forge with me" est notre mode collaboration : un acquéreur ou recruteur peut ouvrir un fil de discussion privé annoté ligne par ligne sur votre projet, puis proposer une collaboration formelle.',
                  },
                  {
                    id: 'faq-5',
                    q: 'The Forge prend-il une commission sur les ventes ?',
                    a: 'Non. Vous gardez 100% de vos revenus sur les projets Premium. The Forge se finance uniquement par les abonnements des Forgerons (plan Free, Pro ou Studio).',
                  },
                ].map(({ id, q, a }) => (
                  <div key={id} className="faq-item">
                    <dt>
                      <button className="faq-toggle" aria-expanded="false" aria-controls={id}>
                        {q}
                        <svg className="faq-chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M19 9l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                    </dt>
                    <dd id={id} className="faq-answer" hidden>
                      <p>{a}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* NEWS */}
            <section className="news-section" aria-labelledby="news-heading">
              <h2 id="news-heading" className="section-title">Blog & Updates</h2>
              <div className="news-grid">
                <article className="news-card">
                  <div className="news-card__body">
                    <a href="/blog/humanity-experience-three-js-naissance-the-forge">
                      <h3 className="news-card__title">Humanity : l&apos;expérience Three.js qui a donné naissance à The Forge</h3>
                    </a>
                    <div className="news-card__tags"><span className="tag">Inside</span></div>
                  </div>
                </article>
                <article className="news-card">
                  <div className="news-card__body">
                    <a href="/blog/mirror-preview-webcontainers-stackblitz">
                      <h3 className="news-card__title">Mirror Preview : comment WebContainers révolutionne le portfolio de développeur</h3>
                    </a>
                    <div className="news-card__tags">
                      <span className="tag">Tech</span>
                      <span className="tag">Mirror</span>
                      <span className="tag">6 min</span>
                    </div>
                  </div>
                </article>
                <article className="news-card news-card--image">
                  <img src="https://www.latelier-conceptionweb.com/app/uploads/2025/12/d-koi-COFXWa6LJdw-unsplash-1-300x300.jpg" alt="Discussion Lab" loading="lazy" width={300} height={300} />
                  <div className="news-card__overlay">
                    <a href="/blog/discussion-lab-annotation-collaboration-code">
                      <p className="news-card__title news-card__title--white">Discussion Lab : annoter du code comme jamais auparavant</p>
                    </a>
                    <div className="news-card__tags">
                      <span className="tag tag--light">Lab</span>
                      <span className="tag tag--light">Collaboration</span>
                      <span className="tag tag--light">7 min</span>
                    </div>
                  </div>
                </article>
                <article className="news-card">
                  <div className="news-card__body">
                    <a href="/blog/monetiser-portfolio-licences-forge">
                      <h3 className="news-card__title">Gratuit, Freemium ou Premium : comment choisir sa licence sur The Forge</h3>
                    </a>
                    <div className="news-card__tags">
                      <span className="tag">Forge</span>
                      <span className="tag">Conseils</span>
                      <span className="tag">5 min</span>
                    </div>
                  </div>
                </article>
                <article className="news-card news-card--image">
                  <img src="https://www.latelier-conceptionweb.com/app/uploads/2025/12/fikret-tozak-Zk-Ydz2IAs-unsplas-300x200.jpg" alt="Three.js WebGL" loading="lazy" width={300} height={200} />
                  <div className="news-card__overlay">
                    <a href="/blog/three-js-webgl-meilleures-experiences-2026">
                      <p className="news-card__title news-card__title--white">Three.js & WebGL : les expériences les plus forgées de 2026</p>
                    </a>
                    <div className="news-card__tags">
                      <span className="tag tag--light">Three.js</span>
                      <span className="tag tag--light">Inspiration</span>
                    </div>
                  </div>
                </article>
                <article className="news-card">
                  <div className="news-card__body">
                    <a href="/blog/forge-with-me-collaboration-designer-developpeur">
                      <h3 className="news-card__title">&quot;Forge with me&quot; : comment transformer un projet en collaboration professionnelle</h3>
                    </a>
                    <div className="news-card__tags">
                      <span className="tag">Lab</span>
                      <span className="tag">Carrière</span>
                      <span className="tag">9 min</span>
                    </div>
                  </div>
                </article>
              </div>
            </section>

          </div>{/* /.content-modules */}

          {/* ═══════════════════════════════════════════
              FOOTER
          ═══════════════════════════════════════════ */}
          <footer className="site-footer" role="contentinfo">
            <span className="site-footer__menu-label">Menu</span>
            <div className="site-footer__inner">
              <nav className="footer-nav" aria-label="Navigation pied de page">
                <ul className="footer-nav__list" role="list">
                  <li>
                    <a href="/explorer" className="footer-nav__parent">Explorer</a>
                    <ul role="list">
                      <li><a href="/explorer?cat=design">Design</a></li>
                      <li><a href="/explorer?cat=dev">Développement</a></li>
                      <li><a href="/explorer?cat=motion">Motion</a></li>
                      <li><a href="/explorer?cat=branding">Branding</a></li>
                    </ul>
                  </li>
                  <li>
                    <a href="/forger" className="footer-nav__parent">Forger</a>
                    <ul role="list">
                      <li><a href="/forger/new">Publier un projet</a></li>
                      <li><a href="/mirror">Mirror Preview</a></li>
                      <li><a href="/forger/licences">Licences</a></li>
                      <li><a href="/pricing">Tarifs</a></li>
                    </ul>
                  </li>
                  <li>
                    <a href="/about" className="footer-nav__parent">La plateforme</a>
                    <ul role="list">
                      <li><a href="/about">À propos</a></li>
                      <li><a href="/about/manifeste">Manifeste</a></li>
                      <li><a href="/roadmap">Roadmap</a></li>
                      <li><a href="/blog">Blog</a></li>
                    </ul>
                  </li>
                  <li>
                    <a href="/lab" className="footer-nav__parent">Communauté</a>
                    <ul role="list">
                      <li><a href="/contact" className="font-bold">Contact</a></li>
                      <li><a href="/blog" className="font-bold">Blog</a></li>
                    </ul>
                  </li>
                </ul>
              </nav>
              <div className="footer-contact-card">
                <h3>The Forge</h3>
                <p>Une plateforme construite par des créatifs, pour des créatifs. Publiez votre travail, préviewez en live, collaborez sans friction.</p>
                <div className="footer-contact-card__actions">
                  <a href="/auth/register" className="btn btn--outline btn--sm">Créer un compte</a>
                  <button className="open-contact btn btn--primary btn--sm">Nous contacter</button>
                </div>
              </div>
            </div>

            <div className="site-footer__bottom">
              <ul className="social-links" role="list" aria-label="Réseaux sociaux">
                {[
                  { href: 'https://github.com/the-forge-app',              title: 'GitHub',   icon: 'github.svg'   },
                  { href: 'https://twitter.com/theforgeapp',               title: 'Twitter',  icon: 'twitter.svg'  },
                  { href: 'https://linkedin.com/company/the-forge-app',    title: 'LinkedIn', icon: 'linkedin.svg' },
                  { href: 'https://dribbble.com/theforgeapp',              title: 'Dribbble', icon: 'dribbble.svg' },
                ].map(({ href, title, icon }) => (
                  <li key={title}>
                    <a href={href} title={title} target="_blank" rel="noopener noreferrer" aria-label={title}>
                      <img src={`/assets/images/icons/${icon}`} alt="" aria-hidden="true" width={16} height={16} className="social-icon" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="site-footer__legal">
                <p className="site-footer__copyright">Copyright 2026 — The Forge. Tous droits réservés.</p>
                <ul className="legal-links" role="list">
                  <li><a href="/mentions-legales">Mentions Légales</a></li>
                  <li><a href="/protection-des-donnees" rel="privacy-policy">Protection des données</a></li>
                  <li><a href="/conditions-utilisation">Conditions d&apos;utilisation</a></li>
                  <li><a href="/credits">Crédits</a></li>
                </ul>
              </div>
            </div>
          </footer>

        </main>
      </div>

      {/* Popup overlay */}
      <div className="popup-overlay" aria-hidden="true" />
    </>
  )
}