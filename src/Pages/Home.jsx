import React, { useState, useEffect } from 'react';

const Home = () => {
  const [timings, setTimings] = useState([]);
  const [city, setCity] = useState('Karachi');
  const [count, setCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');

  const pakCities = ["Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta", "Multan", "Faisalabad", "Sialkot", "Rawalpindi", "Gujranwala"];

  useEffect(() => {
    const fetchRamadanData = async () => {
      try {
        // Fetching Feb and March for 2026 (Ramadan expected starts mid-Feb)
        const resFeb = await fetch(`https://api.aladhan.com/v1/calendarByCity/2026/2?city=${city}&country=Pakistan&method=1`);
        const dataFeb = await resFeb.json();
        const resMarch = await fetch(`https://api.aladhan.com/v1/calendarByCity/2026/3?city=${city}&country=Pakistan&method=1`);
        const dataMarch = await resMarch.json();

        const combined = [...dataFeb.data, ...dataMarch.data];
        // Strictly filtering days where Hijri month is Ramadan
        const ramadanOnly = combined.filter(day => day.date.hijri.month.en === "Ramaḍān");
        setTimings(ramadanOnly);
      } catch (error) {
        console.error("Error fetching Ramadan timings:", error);
      }
    };
    fetchRamadanData();
  }, [city]);

  const filteredTimings = timings.filter(day => 
    day.date.readable.toLowerCase().includes(searchTerm.toLowerCase()) ||
    day.date.hijri.day.includes(searchTerm)
  );

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'var(--camel)', fontSize: '3.5rem', margin: 0 }}>RAMAZAN KAREEM</h1>
        <p style={{ color: 'var(--faded-copper)', letterSpacing: '2px' }}>PAKISTAN TIMING CALENDAR 2026</p>
      </header>

      {/* Dua Section */}
      <div className="dua-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="ramadan-card">
          <h2 style={{ fontSize: '1.4rem' }}>Dua for Sehri</h2>
          <p style={{ fontSize: '1.8rem', direction: 'rtl', margin: '20px 0', fontWeight: '500' }}>
            وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ
          </p>
        </div>
        <div className="ramadan-card">
          <h2 style={{ fontSize: '1.4rem' }}>Dua for Iftari</h2>
          <p style={{ fontSize: '1.8rem', direction: 'rtl', margin: '20px 0', lineHeight: '2.8rem', fontWeight: '500' }}>
            اَللَّهُمَّ اِنِّی لَکَ صُمْتُ وَبِکَ اٰمَنْتُ وَعَلَیْکَ تَوَکَّلْتُ وَعَلٰی رِزْقِکَ اَفْطَرْتُ
          </p>
        </div>
      </div>

      {/* Search & Selection Section */}
      <div className="search-section">
        <div className="search-group">
          <label>Location</label>
          <select onChange={(e) => setCity(e.target.value)} value={city}>
            {pakCities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="search-group">
          <label>Search Date / Roza Number</label>
          <input 
            type="text" 
            placeholder="e.g. 19 Feb or 1" 
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Monthly Cards Grid */}
      <div className="grid">
        {filteredTimings.length > 0 ? (
          filteredTimings.map((day, index) => (
            <div key={index} className="ramadan-card">
              <div style={{ background: 'var(--pitch-black)', color: 'var(--camel)', display: 'inline-block', padding: '5px 15px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                ROZA # {day.date.hijri.day}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginTop: '15px' }}>{day.date.readable}</h3>
              <p style={{ fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.7 }}>{day.date.gregorian.weekday.en}</p>
              
              <div className="time-box-wrapper">
                <div>
                  <p style={{ fontSize: '0.7rem', fontWeight: 'bold', margin: 0 }}>SEHRI</p>
                  <h2 style={{ margin: 0, fontSize: '1.6rem' }}>{day.timings.Fajr.split(' ')[0]}</h2>
                </div>
                <div style={{ borderLeft: '1px solid rgba(0,0,0,0.1)' }}></div>
                <div>
                  <p style={{ fontSize: '0.7rem', fontWeight: 'bold', margin: 0 }}>IFTARI</p>
                  <h2 style={{ margin: 0, fontSize: '1.6rem' }}>{day.timings.Maghrib.split(' ')[0]}</h2>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--camel)' }}>Loading Ramadan schedule...</p>
        )}
      </div>

      {/* Tasbeeh Section */}
      <div className="tasbeeh-box">
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>Digital Tasbeeh</h2>
        <p style={{ fontSize: '1.1rem', letterSpacing: '1px' }}>SubhanAllah | Alhamdulillah | Allahu Akbar</p>
        <h1 style={{ fontSize: '6rem', margin: '20px 0', fontFamily: 'monospace' }}>{count}</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button className="btn" onClick={() => setCount(count + 1)}>COUNT</button>
          <button className="btn btn-reset" onClick={() => setCount(0)}>RESET</button>
        </div>
      </div>

      <footer style={{ textAlign: 'center', padding: '15px 0', borderTop: '1px solid var(--carbon-black)', color: 'var(--faded-copper)', letterSpacing: '1px' }}>
        <p>© 2026 RAMAZAN APP | ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  );
};

export default Home;