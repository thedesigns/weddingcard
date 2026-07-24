import React, { useState, useEffect, useRef } from 'react';
import DoorScene from './components/DoorScene';
export default function App() {
  const [opened, setOpened] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const audioRef = useRef(null);

  const handleOpenDoors = () => {
    if (opened) return;
    setOpened(true);
    // Play audio
    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current.play().catch(e => console.log('Audio autoplay prevented'));
    }

    setShowMain(true);
  };

    useEffect(() => {
      // Generate door stars
      const doorStarsContainer = document.getElementById('doorStars');
      if (doorStarsContainer) {
        for (let i = 0; i < 180; i++) {
          const s = document.createElement('span');
          const size = Math.random() * 2.8 + 0.8;
          const dur = (Math.random() * 3 + 2).toFixed(2);
          const delay = (Math.random() * 4).toFixed(2);
          const gold = Math.random() > 0.65;
          s.style.cssText = `
          position:absolute;
          left:${(Math.random() * 100).toFixed(2)}%;
          top:${(Math.random() * 100).toFixed(2)}%;
          width:${size}px; height:${size}px;
          border-radius:50%;
          background:${gold ? `rgba(212,175,55,${(Math.random() * .7 + .3).toFixed(2)})` : `rgba(255,255,255,${(Math.random() * .5 + .2).toFixed(2)})`};
          animation:starTwinkle ${dur}s ease-in-out ${delay}s infinite;
          pointer-events:none;
        `;
          doorStarsContainer.appendChild(s);
        }
      }

      // Scroll Animations
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

      document.querySelectorAll('[data-anim]').forEach(el => observer.observe(el));

      return () => observer.disconnect();
    }, [showMain]);

    return (
      <>
        <audio ref={audioRef} id="bgMusic" loop preload="auto">
          <source src="nasheed.mp3" type="audio/mpeg" />
          <source src="https://ia801503.us.archive.org/15/items/TalaAlBadruAlayna_201804/Tala%20Al%20Badru%20Alayna.mp3" type="audio/mpeg" />
        </audio>

        <DoorScene opened={opened} onOpen={handleOpenDoors} />

        {/* MAIN CONTENT */}
        <main id="mainContent" className={`main-content ${showMain ? 'visible' : ''}`}>

          {/* HERO SECTION */}
          <section id="heroSection" className="section hero-section">
            <div className="hero-ornament-top">
              <span className="orn-line"></span><span className="orn-star">✦</span><span className="orn-line"></span>
            </div>
            <div className="bismillah-hero" data-anim="fadeDown">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <div className="assalam-hero" data-anim="fadeUp">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ</div>
            <div className="gold-trio" data-anim="fade"><span>❧</span><span>✦</span><span>❧</span></div>

            <div className="host-block" data-anim="fade">
              <p className="we-txt">We,</p>
              <p className="host-nm">Mr. Abdul Azeez & Mrs. Rabiya Azeez</p>
              <p className="host-addr">Mookada (H), Neriyapuram, Mudickal P.O., Perumbavoor</p>
            </div>
            <p className="invite-para" data-anim="fade">
              request the pleasure of your gracious presence, together with your family, at the Wedding Reception of our beloved son
            </p>
            <div className="scroll-guide">
              <div className="sg-line"></div>
              <span>Scroll Down</span>
            </div>
          </section>

          {/* GROOM SECTION */}
          <section id="groomSection" className="section couple-section groom-bg">
            <div className="couple-lbl" data-anim="fade">♡ &nbsp; Groom &nbsp; ♡</div>
            <div className="couple-card groom-card" data-anim="slideL">
              <div className="card-shimmer"></div>
              <div className="card-glow groom-glow"></div>
              <span className="cc-tl">✦</span><span className="cc-tr">✦</span>
              <span className="cc-bl">✦</span><span className="cc-br">✦</span>
              <div className="card-arabic">مُحَمَّد رِضْوَان</div>
              <div className="card-script groom-script">M. A. Muhammad Riswan</div>
              <div className="card-rule groom-rule"></div>
              <div className="card-body">
                <p className="rel-lbl">Son of</p>
                <p className="parent-txt"><strong>Mr. Abdul Azeez</strong> &amp; <strong>Mrs. Rabiya Azeez</strong></p>
                <div className="body-divider">✦</div>
                <p className="grand-lbl">Grand Son of</p>
                <p className="grand-txt">M. K. Musthafa &amp; Pathukutty Musthafa</p>
                <p className="grand-txt">P. A. Kunjumoideen &amp; Nabeesa Kunjumoideen</p>
              </div>
            </div>
            <div className="with-wrap" data-anim="fade">
              <span className="with-line"></span>
              <span className="with-script">with</span>
              <span className="with-line"></span>
            </div>
          </section>

          {/* BRIDE SECTION */}
          <section id="brideSection" className="section couple-section">
            <div className="couple-lbl" data-anim="fade">♡ &nbsp; Bride &nbsp; ♡</div>
            <div className="couple-card bride-card" data-anim="slideR">
              <div className="card-shimmer"></div>
              <div className="card-glow bride-glow"></div>
              <span className="cc-tl">✦</span><span className="cc-tr">✦</span>
              <span className="cc-bl">✦</span><span className="cc-br">✦</span>
              <div className="card-arabic">فَاطِمَة أَشْرَف</div>
              <div className="card-script bride-script">Fathima Ashraf</div>
              <div className="card-rule bride-rule"></div>
              <div className="card-body">
                <p className="rel-lbl">Daughter of</p>
                <p className="parent-txt"><strong>Mr. V. Muhammad Ashraf</strong> &amp; <strong>Mrs. Ashi Ashraf</strong></p>
                <div className="body-divider">✦</div>
                <p className="grand-lbl">Grand Daughter of</p>
                <p className="grand-txt">V. P. Muhammed Haji &amp; Amina Muhammed</p>
                <p className="grand-txt">M. A. Anthru &amp; Rukkiya Anthru</p>
              </div>
            </div>
          </section>

          {/* WEDDING DETAILS SECTION */}
          <section id="detailsSection" className="section details-section">
            <div className="sec-header" data-anim="fade">
              <span className="sec-orn">— ✦ —</span>
              <h2 className="sec-title">Wedding Reception</h2>
              <span className="sec-orn">— ✦ —</span>
            </div>
            <div className="events-grid">
              <div className="ev-card recep-card" data-anim="fade">
                <div className="ev-badge recep-badge">✨ Reception</div>
                <div className="ev-date-block">
                  <div className="ev-month">AUGUST</div>
                  <div className="ev-day">16</div>
                  <div className="ev-year">2026</div>
                  <div className="ev-wday">SUNDAY</div>
                </div>
                <div className="ev-rule"></div>
                <div className="ev-venue">
                  <div className="ev-vname">JHSS Auditorium</div>
                  <div className="ev-vsub">Thandekkad, Kerala</div>
                  <div className="ev-time">⏰ &nbsp;06:00 PM – 09:00 PM</div>
                </div>
                <div className="neon-rim recep-rim"></div>
              </div>
            </div>
          </section>

          {/* MAP SECTION */}
          <section id="mapSection" className="section map-section">
            <div className="sec-header" data-anim="fade">
              <span className="sec-orn">— ✦ —</span>
              <h2 className="sec-title">Venue Location</h2>
              <span className="sec-orn">— ✦ —</span>
            </div>

            <div className="map-panel active">
              <div className="map-card" data-anim="fade">
                <div className="map-infobar recep-infobar">
                  <div className="map-vname">🎭 JHSS Auditorium</div>
                  <div className="map-vtime">06:00 PM – 09:00 PM &nbsp;|&nbsp; Thandekkad, Kerala</div>
                </div>
                <div className="map-frame">
                  <iframe
                    src="https://maps.google.com/maps?q=JHSS+Auditorium+Thandekkad+Kerala&output=embed&z=15"
                    width="100%" height="370" style={{ border: 0 }} allowFullScreen loading="lazy"
                    title="JHSS Auditorium, Thandekkad Kerala"></iframe>
                </div>
                <div className="map-action">
                  <a href="https://maps.google.com/maps?q=JHSS+Auditorium+Thandekkad+Kerala"
                    target="_blank" rel="noopener noreferrer" className="dir-btn recep-dir-btn">🧭 Get Directions</a>
                </div>
              </div>
            </div>
          </section>

          {/* SHARING THE HAPPINESS SECTION */}
          <section id="sharingSection" className="section sharing-section">
            <div className="sec-header" data-anim="fade">
              <span className="sec-orn">— ✦ —</span>
              <h2 className="sec-title">Sharing the Happiness</h2>
              <span className="sec-orn">— ✦ —</span>
            </div>
            <div className="sharing-names" data-anim="fade">
              <span className="sh-name">Laaiq</span><span className="sh-dot">✦</span>
              <span className="sh-name">Naiha</span><span className="sh-dot">✦</span>
              <span className="sh-name">Lamin</span><span className="sh-dot">✦</span>
              <span className="sh-name">Laiba</span>
            </div>
            <div style={{ marginTop: '30px', textAlign: 'center', maxWidth: '600px', fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--text-dim)' }} data-anim="fade">
              Your gracious presence and blessings will make this joyous occasion truly memorable.
            </div>
          </section>

          {/* FOOTER */}
          <footer id="footerSection" className="section footer-section">
            <div className="ft-arabic" data-anim="fade">جَزَاكَ اللَّهُ خَيْرًا</div>
            <div className="ft-eng" data-anim="fade">With Best Compliments</div>
            <p className="ft-dua" data-anim="fade">
              Mr. Abdul Azeez & Mrs. Rabiya Azeez<br />and Family
            </p>
            <div className="ft-orn">❧ ✦ ✿ ✦ ❧</div>
            <div className="ft-couple">MA Muhammad Riswan &nbsp;♡&nbsp; Fathima Ashraf</div>
            <div className="ft-date">August 16, 2026</div>
          </footer>

          {/* FLOATING WHATSAPP BUTTON */}
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent('You are cordially invited to our wedding on August 16, 2026. Please click the link to view the invitation! ' + window.location.href)}`}
            className="floating-whatsapp-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </main>
      </>
    );
  }
