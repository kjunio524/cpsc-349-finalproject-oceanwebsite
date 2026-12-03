import { useState } from 'react';
import { EVENTS_DATA } from './events';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function App() {
  const today = new Date();
  const todayString = today.toLocaleDateString('en-CA');

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const [hoveredDate, setHoveredDate] = useState(null);
  const [rsvpStatus, setRsvpStatus] = useState([]);
  const [isScubaCertified, setIsScubaCertified] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [agency, setAgency] = useState('');
  const [certification, setCertification] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const hasValidScuba = isRegistered && isScubaCertified && agency.trim() !== '' && certification.trim() !== '';
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const calendarCells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const formatDate = (day) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  return (
    <div className="relative min-h-screen bg-[#08121e] text-slate-200">
      {/* Background has a jellyfish video */}
      <div className="fixed inset-x-0 top-0 h-[85vh] z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-55"
        >
          <source src="/ocean.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#08121e]/40 via-[#08121e]/75 to-[#08121e]" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Top Nav */}
        <nav className="py-8 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-slate-400">
          <span className="text-white font-semibold tracking-[0.3em]">
            PACIFIC PULSE
          </span>
          <div className="flex gap-8">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#schedule" className="hover:text-white transition">Schedule</a>
            <a href="#register" className="hover:text-white transition">Volunteer</a>
          </div>
        </nav>

        {/* Centered Editorial Title */}
        <header className="pt-14 pb-24 text-center max-w-3xl mx-auto">
          <p className="font-editorial italic text-xl md:text-2xl text-cyan-200/80 mb-2">
            discover the world of
          </p>
          <h1 className="font-editorial text-5xl md:text-7xl font-normal uppercase tracking-[0.08em] text-white leading-tight">
            Pacific Pulse
          </h1>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400 mt-5">
            {/* Placeholder text replace later */}
            Where the Ocean's Rhythm Meets Human Passion
          </p>
        </header>

        <section id="about" className="py-16 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/80 mb-2">
          About Us
          </p>
          <h2 className="font-editorial text-4xl md:text-5xl text-white">
            Our Mission
            </h2>
          </div>

          <div className="md:col-span-8 max-w-xl">
            <p className="text-base md:text-lg text-slate-200/90 font-light leading-relaxed">
              Pacific Pulse aims to restore the health and vitality of our oceans. Based on the California Coast, we collaborate with and educate local communities about marine conservation.
            </p>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <span className="font-editorial text-3xl md:text-4xl text-white block">
                  840+
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-300/80 mt-1 block">
                  Lbs of Debris Removed
                </span>
              </div>

              <div>
                <span className="font-editorial text-3xl md:text-4xl text-white block">
                  12+
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-300/80 mt-1 block">
                  Local Coves and Beaches Cleaned
                </span>
              </div>

              <div>
                <span className="font-editorial text-3xl md:text-4xl text-white block">
                  345+
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-300/80 mt-1 block">
                  Community Volunteers
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Everything below this is the sign up form */}
        <section id="register" className="py-16 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/80 mb-2">
              Join Us
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl text-white">
              Volunteer Registration
            </h2>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed font-light">
              Register to join our volunteer program. Verify your scuba credentials to unlock underwater dives.
              Ensure all required fields are completed accurately.
            </p>
          </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="md:col-span-8 space-y-6 max-w-xl">
          {isRegistered && (
            <div className="p-4 border border-emerald-400/40 bg-emerald-500/10 text-xs tracking-wide">
              Registration successful! Welcome aboard, {fullName}!
            </div>
          )}

        {/* Full Name Input */}
        <div>
          <label className="block text-[10px] uppercase tracking-[0.25em] text-slate-400 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
            placeholder="Enter your full name"
          />
        </div>

        {/* Email Input */}
        <div>
          <label className="block text-[10px] uppercase tracking-[0.25em] text-slate-400 mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
            placeholder="Enter your email"
          />
        </div>
        {/* Volunteer Preferences */}
        <div>
          <span className="block text-[10px] uppercase tracking-[0.25em] text-slate-400 mb-2">
            Event Preferences
          </span>
            {/* Event preference checkboxes or buttons go here */}
            <div>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="form-checkbox" />
                  <span>Beach Cleanups</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 cursor-pointer" />
                  <span>Dive Cleanups</span>
                </label>
                
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 cursor-pointer" />
                  <span>School Lectures</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 cursor-pointer" />
                  <span>Charity Events</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 cursor-pointer" />
                  <span>Banquets</span>
                </label>
            </div>
          </div>
          {/* Scuba Certification Gate that controls access to dive events*/}
          <div className="pt-2">
            {/* Toggles scuba certification */}
            <label className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-cyan-200 cursor-pointer">
              <input type="checkbox"
              checked={isScubaCertified}
              onChange={(e) => setIsScubaCertified(e.target.checked)}
              className="w-4 h-4 cursor-pointer"
              />
              <span>I am a certified Scuba Diver</span>
            </label>
          
          {/* Conditional Accordion */}
          {isScubaCertified && (
            <div className= "mt-4 p-5 border border-cyan-300/30 bg-cyan-950/20 space-y-4">
              <input type="text"
              required value={agency}
              onChange={(e) => setAgency(e.target.value)}
              placeholder="Enter your scuba agency"
              className=
              "w-full bg-transparent border-b border-white/20 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-300"
              />
              <input type="text"
              required value={certification}
              onChange={(e) => setCertification(e.target.value)}
              className=
              "w-full bg-transparent border-b border-white/20 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-300"
              placeholder="Enter your certification"
              />
            </div>
          )}
        </div>
        </div>
        <button type="submit"
        className="px-8 py-3 border border-cyan-300/60 text-[11px] uppercase tracking-[0.2em] font-semibold text-cyan-200 hover:bg-cyan-300 hover:text-white transition cursor-pointer"
        >
          Submit
        </button>
      </form>
    </section>


        {/* Everything below this is related to the calendar function in the document */}

        {/* RSVP Toggle for Scuba Certification */}
        <section id="schedule" className="py-16 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-300/80 mb-2">
              Monthly Operations
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl text-white">
              {currentMonth.toLocaleString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </h2>
          </div>

          <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-slate-400">
            <button
              onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
              className="hover:text-white transition cursor-pointer"
            >
              ← Prev
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
              className="hover:text-white transition cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Weekday Header Row */}
        <div className="grid grid-cols-7 border-t border-l border-white/10 bg-white/[0.02]">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-3 text-center text-[10px] uppercase tracking-[0.25em] text-slate-400 border-r border-b border-white/10"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 border-l border-white/10">
          {calendarCells.map((day, i) => {
            if (!day) {
              return (
                <div
                  key={`empty-${i}`}
                  className="h-28 border-r border-b border-white/10 bg-[#060e17]/60"
                />
              );
            }

            const dateKey = formatDate(day);
            const dayEvents = EVENTS_DATA.filter((e) => e.date === dateKey);
            const isSelected = selectedDate === dateKey;
            const isHovered = hoveredDate === dateKey;
            const isToday = dateKey === todayString;
            const hasEvents = dayEvents.length > 0;
            const isVisible = hasEvents && (isHovered || isSelected);

            return (
              <div
                key={dateKey}
                onMouseEnter={() => setHoveredDate(dateKey)}
                onMouseLeave={() => setHoveredDate(null)}
                onClick={() => {
                  if (hasEvents) setSelectedDate(isSelected ? null : dateKey);
                }}
                className={`relative h-28 p-2.5 border-r border-b border-white/10 transition-colors flex flex-col justify-between ${
                  hasEvents
                    ? 'cursor-pointer bg-white/[0.03] hover:bg-white/[0.08]'
                    : 'bg-transparent'
                } ${
                  isSelected ? 'bg-cyan-950/50 ring-1 ring-inset ring-cyan-300/60' : ''
                }`}
              >
                {/* Just to mark today's date */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-light ${
                      isToday
                        ? 'text-cyan-300 font-semibold underline underline-offset-4'
                        : 'text-slate-400'
                    }`}
                  >
                    {String(day).padStart(2, '0')}
                  </span>
                  {hasEvents && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  )}
                </div>

                <div className="space-y-1 overflow-hidden">
                  {dayEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="text-[10px] tracking-wide text-cyan-200 border-l-2 border-cyan-300 pl-1.5 truncate"
                    >
                      {ev.title}
                    </div>
                  ))}
                </div>

                {/* Popover window to display the event details. Grabbed from react.dev Event propagation and Tailwind CSS */}
                {hasEvents && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 w-72 bg-[#0b1929]/95 backdrop-blur-xl border border-white/20 shadow-2xl p-5 text-left cursor-default transition-all duration-200 ease-out ${
                      isVisible
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                        : 'opacity-0 translate-y-1 scale-95 pointer-events-none'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                        {dateKey}
                      </span>
                      {isSelected && (
                        <button
                          onClick={() => {
                            setSelectedDate(null);
                            setHoveredDate(null);
                          }}
                          className="text-slate-400 hover:text-white text-xs cursor-pointer"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      {dayEvents.map((event) => {
                        const isLocked = event.requiresScuba && !hasValidScuba;
                        const isRsvped = rsvpStatus.includes(event.id);

                        return (
                          <div key={event.id} className="space-y-2">
                            <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400 block">
                              {event.category}
                            </span>
                            <h4 className="font-editorial text-xl text-white leading-snug">
                              {event.title}
                            </h4>
                            <p className="text-xs text-slate-300 font-light leading-relaxed">
                              {event.description}
                            </p>
                            <p className="text-[11px] text-cyan-200/80 pt-1">
                              {event.time} • {event.location}
                            </p>

                            <button
                              disabled={isLocked || isRsvped}
                              onClick={() =>
                                setRsvpStatus([...rsvpStatus, event.id])
                              }
                              className={`w-full mt-2 py-2 text-[11px] uppercase tracking-[0.2em] font-semibold border transition ${
                                isRsvped
                                  ? 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10'
                                  : isLocked
                                  ? 'border-white/10 text-slate-500 cursor-not-allowed'
                                  : 'border-cyan-300/60 text-cyan-200 hover:bg-cyan-300 hover:text-[#08121e] cursor-pointer'
                              }`}
                            >
                              {isRsvped
                                ? 'Confirmed ✓'
                                : isLocked
                                ? 'Scuba Cert Required'
                                : 'RSVP'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
              {/* === MINIMALIST EDITORIAL FOOTER === */}
        <footer className="mt-24 pt-12 pb-16 border-t border-white/10 text-xs text-slate-400">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Left: Brand & Tagline */}
            <div>
              <span className="text-white font-semibold uppercase tracking-[0.3em] block mb-1.5">
                PACIFIC PULSE
              </span>
              <p className="text-xs text-slate-400 font-light">
                Coastal Stewardship & Marine Restoration • California Coast
              </p>
            </div>

            {/* Right: Quick Anchor Links */}
            <div className="flex gap-8 text-[11px] uppercase tracking-[0.25em]">
              <a href="#about" className="hover:text-white transition">
                Our Mission
              </a>
              <a href="#register" className="hover:text-white transition">
                Volunteer
              </a>
              <a href="#schedule" className="hover:text-white transition">
                Schedule
              </a>
            </div>
          </div>

          {/* Footer Disclaimed and Copyright here. This is a prototype and not an actual organization. */}
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
            <span>© {new Date().getFullYear()} Pacific Pulse</span>
            <span>
              Pacific Pulse is a conceptual frontend prototype for a school project. Events and venues shown are for demonstration purposes only and do not reflect actual events or organizations. This is not representative of an actual organization.
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
