import React, { useState, useEffect, useRef } from 'react';
import DoorScene from './components/DoorScene';
import AddCalendarButton from './components/AddCalendarButton';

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
                  <AddCalendarButton />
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
            <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" fill="currentColor" viewBox="0 0 16 16" style={{ marginTop: '-1px', marginLeft: '1px' }}>
              <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
            </svg>
          </a>
        </main>
      </>
    );
  }
