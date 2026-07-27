import React from 'react';
import AddCalendarButton from './AddCalendarButton';

export default function InvitationContent({ isVisible }) {
  return (
    <div className={`invitation-content ${isVisible ? 'visible' : ''}`}>
      <div className="bismillah">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
      <div className="greeting">السلام عليكم ورحمة الله وبركاته</div>

      <div className="intro-text">We,</div>

      <div className="host-section">
        <div className="host-name">Mr. Abdul Azeez & Mrs. Rabiya Azeez</div>
        <div className="host-address">
          Mookada (H), Neriyapuram,<br />
          Mudickal P.O., Perumbavoor
        </div>
      </div>

      <div className="invite-request">
        request the pleasure of your gracious presence, together with your family, at the Wedding Reception of our beloved son
      </div>

      <div className="couple-section">
        {/* GROOM */}
        <div className="person-block">
          <div className="person-name">M. A. Muhammad Riswan</div>
          <div className="person-details">
            S/o Mr. Abdul Azeez & Mrs. Rabiya Azeez<br />
            Mookada (H), Neriyapuram,<br />
            Mudickal P.O., Perumbavoor<br />
            and Family<br />
            <br />
            Grand S/o of<br />
            M. K. Musthafa & Pathukutty Musthafa<br />
            P. A. Kunjumoideen & Nabeesa Kunjumoideen
          </div>
        </div>

        <div className="with-divider">with</div>

        {/* BRIDE */}
        <div className="person-block">
          <div className="person-name">Fathima Ashraf</div>
          <div className="person-details">
            D/o Mr. V. Muhammad Ashraf & Mrs. Ashi Ashraf<br />
            Vellachalil House,<br />
            East Vazhappilly P.O., Attayam,<br />
            Muvattupuzha<br />
            <br />
            Grand D/o of<br />
            V. P. Muhammed Haji & Amina Muhammed<br />
            M. A. Anthru & Rukkiya Anthru
          </div>
        </div>
      </div>

      <div className="event-details">
        <div className="event-title">Wedding Reception</div>
        <div className="event-info">
          <span>📅</span> Sunday, 16 August 2026
        </div>
        <div className="event-info">
          <span>🕕</span> 6:00 PM – 9:00 PM
        </div>
        <div className="event-info">
          <span>📍</span> JHSS AUDITORIUM<br />Thandekkad, Kerala
        </div>
        <AddCalendarButton />
      </div>

      <div className="sharing-happiness">
        <div className="sharing-title">Sharing the Happiness</div>
        <div className="sharing-names">
          Laaiq<br />
          Naiha<br />
          Lamin<br />
          Laiba
        </div>
      </div>

      <div className="closing-line">
        Your gracious presence and blessings will make this joyous occasion truly memorable.
      </div>

      <div className="host-section">
        <div className="compliments">With Best Compliments</div>
        <div className="host-address">
          Mr. Abdul Azeez & Mrs. Rabiya Azeez<br />
          and Family
        </div>
      </div>
    </div>
  );
}
