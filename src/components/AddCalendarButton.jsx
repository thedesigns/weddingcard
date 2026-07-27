import React, { useState, useRef, useEffect } from 'react';

export default function AddCalendarButton({ className = "" }) {
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef(null);

  // Event details
  const event = {
    title: "Wedding Reception - Riswan & Fathima",
    description: "We cordially invite you to the Wedding Reception of M. A. Muhammad Riswan & Fathima Ashraf.",
    location: "JHSS Auditorium, Thandekkad, Kerala",
    // 16 August 2026, 6:00 PM to 9:00 PM IST (GMT+5:30)
    // In UTC: 2026-08-16 12:30:00 to 15:30:00
    startUtc: "20260816T123000Z",
    endUtc: "20260816T153000Z",
    startIso: "2026-08-16T18:00:00+05:30",
    endIso: "2026-08-16T21:00:00+05:30"
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowOptions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Download .ics for iOS Apple Calendar & Outlook
  const downloadIcs = (e) => {
    if (e) e.stopPropagation();
    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Riswan & Fathima Wedding Reception//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:wedding-reception-riswan-fathima-20260816@weddingcard`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
      `LOCATION:${event.location}`,
      `DTSTART:${event.startUtc}`,
      `DTEND:${event.endUtc}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Wedding_Reception_Riswan_Fathima.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    setShowOptions(false);
  };

  // Open Google Calendar (Android & Web)
  const openGoogleCal = (e) => {
    if (e) e.stopPropagation();
    const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(event.title)}` +
      `&dates=${event.startUtc}/${event.endUtc}` +
      `&details=${encodeURIComponent(event.description)}` +
      `&location=${encodeURIComponent(event.location)}`;
    window.open(googleUrl, '_blank', 'noopener,noreferrer');
    setShowOptions(false);
  };

  // Open Outlook Web
  const openOutlookCal = (e) => {
    if (e) e.stopPropagation();
    const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent` +
      `&subject=${encodeURIComponent(event.title)}` +
      `&startdt=${encodeURIComponent(event.startIso)}` +
      `&enddt=${encodeURIComponent(event.endIso)}` +
      `&location=${encodeURIComponent(event.location)}` +
      `&body=${encodeURIComponent(event.description)}`;
    window.open(outlookUrl, '_blank', 'noopener,noreferrer');
    setShowOptions(false);
  };

  // Smart 1-click handler
  const handlePrimaryClick = () => {
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

    if (isIOS) {
      // Direct native iOS save via .ics
      downloadIcs();
    } else {
      // Toggle dropdown options for Android / Web users
      setShowOptions(prev => !prev);
    }
  };

  return (
    <div className={`calendar-btn-wrapper ${className}`} ref={dropdownRef}>
      <button 
        type="button" 
        className="add-cal-btn"
        onClick={handlePrimaryClick}
        title="Add to Native Calendar (iOS & Android)"
      >
        <span className="cal-icon">📅</span>
        <span className="cal-text">Save to Calendar</span>
        <span className="cal-arrow">{showOptions ? '▲' : '▼'}</span>
      </button>

      {showOptions && (
        <div className="cal-options-dropdown">
          <div className="cal-dropdown-header">Select your Calendar</div>
          <button type="button" className="cal-opt-btn ios-opt" onClick={downloadIcs}>
            <span className="opt-icon">🍏</span>
            <div className="opt-info">
              <span className="opt-title">Apple Calendar</span>
              <span className="opt-sub">1-Click for iOS / iPhone / Mac</span>
            </div>
          </button>
          
          <button type="button" className="cal-opt-btn android-opt" onClick={openGoogleCal}>
            <span className="opt-icon">🤖</span>
            <div className="opt-info">
              <span className="opt-title">Google Calendar</span>
              <span className="opt-sub">1-Click for Android & Web</span>
            </div>
          </button>

          <button type="button" className="cal-opt-btn outlook-opt" onClick={openOutlookCal}>
            <span className="opt-icon">📧</span>
            <div className="opt-info">
              <span className="opt-title">Outlook Calendar</span>
              <span className="opt-sub">Microsoft Outlook Web</span>
            </div>
          </button>

          <button type="button" className="cal-opt-btn ics-opt" onClick={downloadIcs}>
            <span className="opt-icon">📎</span>
            <div className="opt-info">
              <span className="opt-title">Download .ics File</span>
              <span className="opt-sub">Universal iCal file format</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
