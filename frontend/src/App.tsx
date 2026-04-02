import { useEffect, useState } from 'react';
import './App.css';
import './index.css';

import * as RadioGroup from '@radix-ui/react-radio-group';
import * as Slider from '@radix-ui/react-slider';
import * as Switch from '@radix-ui/react-switch';

interface Termek {
  id: number;
  nev: string;
  ar: number;
  raktarDarab: number;
  szin: string;
  ertekeles: number;
  kiadasEv: number;
  publikalt: boolean;
}

interface TermekForm {
  nev: string;
  ar: number;
  raktarDarab: number;
  szin: string;
  ertekeles: number;
  kiadasEv: number;
  publikalt: boolean;
}

const API_URL = 'http://localhost:3000/termek';

const initialForm = (): TermekForm => ({
  nev: '',
  ar: 0,
  raktarDarab: 0,
  szin: '',
  ertekeles: 0,
  kiadasEv: new Date().getFullYear(),
  publikalt: false,
});

function App() {
  const [termekek, setTermekek] = useState<Termek[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<TermekForm>(initialForm());

  const loadTermekek = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error(`Betöltési hiba: ${res.status}`);
      }
      const data: Termek[] = await res.json();
      setTermekek(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTermekek();
  }, []);

  const validateForm = (): boolean => {
    if (!form.nev.trim()) return setError('A név kötelező!'), false;
    if (form.ar <= 0) return setError('Az ár legyen 0-nál nagyobb!'), false;
    if (form.raktarDarab < 0) return setError('A készlet nem lehet negatív!'), false;
    if (!form.szin) return setError('Válassz színt!'), false;
    setError('');
    return true;
  };

  const submitForm = async () => {
    if (!validateForm()) return;

    try {
      setError('');
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          publikalt: Boolean(form.publikalt),
        }),
      });

      if (!res.ok) {
        throw new Error(`Sikertelen mentés: ${res.status}`);
      }

      await loadTermekek();
      setForm(initialForm());
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const deleteTermek = async (id: number) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        throw new Error(`Sikertelen törlés: ${res.status}`);
      }
      await loadTermekek();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const updateStock = async (termek: Termek, diff: number) => {
    const newValue = termek.raktarDarab + diff;
    if (newValue < 0) return;

    try {
      setError('');
      const res = await fetch(`${API_URL}/${termek.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raktarDarab: newValue }),
      });
      if (!res.ok) {
        throw new Error(`Sikertelen frissítés: ${res.status}`);
      }
      await loadTermekek();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const changeColor = async (termek: Termek, newSzin: string) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${termek.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ szin: newSzin }),
      });
      if (!res.ok) {
        throw new Error(`Sikertelen színmódosítás: ${res.status}`);
      }
      await loadTermekek();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const togglePublish = async (termek: Termek) => {
    try {
      setError('');
      const res = await fetch(`${API_URL}/${termek.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publikalt: !termek.publikalt }),
      });
      if (!res.ok) {
        throw new Error(`Sikertelen állapotváltás: ${res.status}`);
      }
      await loadTermekek();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="container">
      <header>
        <h1 className="me-auto">Termékkezelő</h1>
        <nav style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <a
            href="https://petrik.hu/"
            target="_blank"
            rel="noreferrer"
          >
            <button>Petrik</button>
          </a>

          <a href="#felvetel"><button>Felvétel</button></a>
          <a href="#lista"><button>Lista </button></a>
          <a href="#footer"><button>Kapcsolat</button></a>
        </nav>
      </header>

      <main>
        <section id="felvetel">
          <h2>Termék felvétel</h2>
          <form onSubmit={(e) => { e.preventDefault(); submitForm(); }}>
            <label>Név</label>
            <input
              placeholder="Név"
              value={form.nev}
              onChange={(e) => setForm({ ...form, nev: e.target.value })}
            />

            <label>Ár</label>
            <input
              type="number"
              placeholder="Ár"
              value={form.ar}
              onChange={(e) => setForm({ ...form, ar: Number(e.target.value) })}
            />

            <label>Raktár készlet</label>
            <input
              type="number"
              placeholder="Raktár"
              value={form.raktarDarab}
              onChange={(e) => setForm({ ...form, raktarDarab: Number(e.target.value) })}
            />

            <label>Kiadás éve</label>
            <input
              type="number"
              placeholder="Év"
              value={form.kiadasEv}
              onChange={(e) => setForm({ ...form, kiadasEv: Number(e.target.value) })}
            />

            <label>Szín</label>
            <div style={{ marginBottom: '10px' }}>
              <RadioGroup.Root
                value={form.szin}
                onValueChange={(value) => setForm({ ...form, szin: value })}
                style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}
              >
                {['Piros', 'Kék', 'Zöld', 'Fekete', 'Rózsaszín'].map((color) => (
                  <RadioGroup.Item
                    key={color}
                    value={color}
                    asChild
                  >
                    <button 
                      type="button"
                      style={{ 
                        backgroundColor: form.szin === color ? '#8b5e3c' : '#1e3a5f',
                        border: form.szin === color ? '2px solid #ffffff' : 'none'
                      }}
                    >
                      {color}
                    </button>
                  </RadioGroup.Item>
                ))}
              </RadioGroup.Root>
            </div>

            <label>Értékelés: {form.ertekeles}</label>
            <div style={{ padding: '10px 0' }}>
              <Slider.Root
                min={0}
                max={10}
                step={1}
                value={[form.ertekeles]}
                onValueChange={(val) => setForm({ ...form, ertekeles: val[0] ?? 0 })}
                style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '100%', height: 20 }}
              >
                <Slider.Track
                  style={{ backgroundColor: '#1e3a5f', position: 'relative', flexGrow: 1, borderRadius: '9999px', height: 6 }}
                >
                  <Slider.Range style={{ position: 'absolute', backgroundColor: '#8b5e3c', borderRadius: '9999px', height: '100%' }} />
                </Slider.Track>
                <Slider.Thumb
                  style={{ display: 'block', width: 20, height: 20, backgroundColor: 'white', borderRadius: 10, cursor: 'pointer' }}
                  aria-label="Értékelés"
                />
              </Slider.Root>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
              <input
                type="checkbox"
                checked={form.publikalt}
                onChange={(e) => setForm({ ...form, publikalt: e.target.checked })}
                style={{ width: '20px', height: '20px', cursor: 'pointer', marginBottom: 0 }}
              />
              <label style={{ margin: 0 }}>Publikált</label>
            </div>

            {error && <p style={{ color: '#ff6b6b', marginTop: '10px' }}>{error}</p>}

            <button type="submit" style={{ width: '100%', marginTop: '20px' }}>
              Felvétel
            </button>
          </form>
        </section>

        <section id="lista">
          <h2>Termékek lista</h2>

          {loading && <p style={{ textAlign: 'center' }}>Betöltés...</p>}

          <div className="termek-lista">
            {termekek.map((termek) => (
              <article key={termek.id} className="termek">
                <div className="termek-adatok">
                  <h3>{termek.nev}</h3>
                  <small>
                    Ár: {termek.ar} Ft  <br />
                    Raktári mennyiség: {termek.raktarDarab} db  <br />
                    Szín: {termek.szin}  <br />
                    Értékelés: {termek.ertekeles}  <br />
                    Év: {termek.kiadasEv}  {' '} <br />
                    <span style={{ color: termek.publikalt ? '#8eff8e' : '#ff8e8e' }}>
                      {termek.publikalt ? 'Publikált' : 'Nem publikált'}
                    </span>
                  </small>
                </div>

                <div className="termek-gombok" style={{ margin: 0, padding: '5px', boxShadow: 'none', background: 'transparent', border: 'none' }}>
                  <button onClick={() => deleteTermek(termek.id)} className="action-button" title="Törlés">🗑️</button>
                  <button onClick={() => updateStock(termek, 1)} className="action-button" title="Raktári készlet növelése">+</button>
                  <button onClick={() => updateStock(termek, -1)} className="action-button" title="Raktári készlet csökkentése">-</button>
                  
                  <select 
                    className="action-button" 
                    title="Szín módosítása"
                    value={termek.szin} 
                    onChange={(e) => changeColor(termek, e.target.value)}
                    style={{ padding: '8px', height: 'auto', width: 'auto', minWidth: '80px' }}
                  >
                    {['Piros', 'Kék', 'Zöld', 'Fekete', 'Rózsaszín'].map(color => (
                      <option key={color} value={color}>{color}</option>
                    ))}
                  </select>

                  <button onClick={() => togglePublish(termek)} className="action-button">
                    {termek.publikalt ? 'Elrejtés' : 'Publikálás'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="footer">
        <p>&copy; 2026 Termékkezelő. Minden jog fenntartva.</p>
        <p>G.Gergő 13.D</p>
      </footer>
    </div>
  );
}

export default App;