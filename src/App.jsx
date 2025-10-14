import { useState, useEffect } from 'react';
import { ArrowRightLeft, Copy, Check, Star, Trash2, Volume2, History } from 'lucide-react';

export default function UniversalConverter() {
  const [category, setCategory] = useState('distance');
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('km');
  const [toUnit, setToUnit] = useState('miles');
  const [copied, setCopied] = useState(false);
  const [precision, setPrecision] = useState(4);
  const [favorites, setFavorites] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const converters = {
    distance: {
      name: '📏 Distance',
      units: {
        km: { label: 'Kilomètres (km)', factor: 1 },
        miles: { label: 'Miles (mi)', factor: 0.621371 },
        m: { label: 'Mètres (m)', factor: 1000 },
        feet: { label: 'Pieds (ft)', factor: 3280.84 },
        cm: { label: 'Centimètres (cm)', factor: 100000 },
        inches: { label: 'Pouces (in)', factor: 39370.1 },
        yards: { label: 'Yards (yd)', factor: 1093.61 },
        nautical: { label: 'Milles nautiques (nm)', factor: 0.539957 }
      }
    },
    weight: {
      name: '⚖️ Poids',
      units: {
        kg: { label: 'Kilogrammes (kg)', factor: 1 },
        lbs: { label: 'Livres (lbs)', factor: 2.20462 },
        g: { label: 'Grammes (g)', factor: 1000 },
        oz: { label: 'Onces (oz)', factor: 35.274 },
        tonnes: { label: 'Tonnes (t)', factor: 0.001 },
        stone: { label: 'Stones (st)', factor: 0.157473 },
        mg: { label: 'Milligrammes (mg)', factor: 1000000 }
      }
    },
    temperature: {
      name: '🌡️ Température',
      units: {
        celsius: { label: 'Celsius (°C)', convert: (val, to) => to === 'fahrenheit' ? (val * 9/5) + 32 : val + 273.15 },
        fahrenheit: { label: 'Fahrenheit (°F)', convert: (val, to) => to === 'celsius' ? (val - 32) * 5/9 : (val - 32) * 5/9 + 273.15 },
        kelvin: { label: 'Kelvin (K)', convert: (val, to) => to === 'celsius' ? val - 273.15 : (val - 273.15) * 9/5 + 32 }
      },
      special: true
    },
    volume: {
      name: '📊 Volume',
      units: {
        liters: { label: 'Litres (L)', factor: 1 },
        gallons: { label: 'Gallons US (gal)', factor: 0.264172 },
        ml: { label: 'Millilitres (ml)', factor: 1000 },
        fl_oz: { label: 'Onces fluides (fl oz)', factor: 33.814 },
        pints: { label: 'Pintes (pt)', factor: 2.11338 },
        cups: { label: 'Tasses (cup)', factor: 4.22675 },
        gallons_uk: { label: 'Gallons UK (gal UK)', factor: 0.219969 },
        cubic_meters: { label: 'Mètres cubes (m³)', factor: 0.001 }
      }
    },
    speed: {
      name: '💨 Vitesse',
      units: {
        kmh: { label: 'Km/heure (km/h)', factor: 1 },
        mph: { label: 'Miles/heure (mph)', factor: 0.621371 },
        mps: { label: 'Mètres/seconde (m/s)', factor: 0.277778 },
        knots: { label: 'Noeuds (kn)', factor: 0.539957 }
      }
    },
    energy: {
      name: '⚡ Énergie',
      units: {
        joules: { label: 'Joules (J)', factor: 1 },
        calories: { label: 'Calories (cal)', factor: 0.239006 },
        kwh: { label: 'Kilowatt-heure (kWh)', factor: 0.000000277778 },
        btu: { label: 'BTU (BTU)', factor: 0.000947817 }
      }
    },
    currency: {
      name: '💵 Devises',
      units: {
        usd: { label: 'Dollar US ($)', rate: 1 },
        eur: { label: 'Euro (€)', rate: 0.92 },
        gbp: { label: 'Livre sterling (£)', rate: 0.79 },
        jpy: { label: 'Yen japonais (¥)', rate: 149.50 },
        chf: { label: 'Franc suisse (CHF)', rate: 0.88 },
        cad: { label: 'Dollar canadien (C$)', rate: 1.36 },
        aud: { label: 'Dollar australien (A$)', rate: 1.53 },
        mxn: { label: 'Peso mexicain (Mex$)', rate: 17.05 },
        inr: { label: 'Roupie indienne (₹)', rate: 83.12 }
      },
      currency: true
    },
    storage: {
      name: '💾 Stockage',
      units: {
        bytes: { label: 'Bytes (B)', factor: 1 },
        kb: { label: 'Kilobytes (KB)', factor: 0.0009765625 },
        mb: { label: 'Megabytes (MB)', factor: 0.00000095367 },
        gb: { label: 'Gigabytes (GB)', factor: 0.00000000093 },
        tb: { label: 'Terabytes (TB)', factor: 0.00000000000091 },
        pb: { label: 'Petabytes (PB)', factor: 0.00000000000000089 }
      }
    },
    time: {
      name: '⏰ Temps',
      units: {
        seconds: { label: 'Secondes (s)', factor: 1 },
        minutes: { label: 'Minutes (min)', factor: 0.0166667 },
        hours: { label: 'Heures (h)', factor: 0.000277778 },
        days: { label: 'Jours (j)', factor: 0.0000115741 },
        weeks: { label: 'Semaines (sem)', factor: 0.00000165344 },
        months: { label: 'Mois (mois)', factor: 0.000000380517 },
        years: { label: 'Années (ans)', factor: 0.0000000316887 }
      }
    },
    clothes: {
      name: '👕 Tailles',
      units: {
        xs: { label: 'XS (EU 32)', size: 'XS' },
        s: { label: 'S (EU 36)', size: 'S' },
        m: { label: 'M (EU 40)', size: 'M' },
        l: { label: 'L (EU 44)', size: 'L' },
        xl: { label: 'XL (EU 48)', size: 'XL' },
        xxl: { label: 'XXL (EU 52)', size: 'XXL' }
      },
      special: true
    },
    angles: {
      name: '📐 Angles',
      units: {
        degrees: { label: 'Degrés (°)', factor: 1 },
        radians: { label: 'Radians (rad)', factor: 0.0174533 },
        gradians: { label: 'Gradians (grad)', factor: 1.11111 }
      }
    }
  };

  const convert = () => {
    if (!inputValue) return '0';

    const num = parseFloat(inputValue);
    if (isNaN(num)) return '0';

    const currentCategory = converters[category];

    if (category === 'temperature' || category === 'clothes' || category === 'angles') {
      if (category === 'clothes') return '—';
      if (category === 'angles') {
        const fromFactor = currentCategory.units[fromUnit].factor;
        const toFactor = currentCategory.units[toUnit].factor;
        const baseValue = num / fromFactor;
        return (baseValue * toFactor).toFixed(precision);
      }
      return currentCategory.units[fromUnit].convert(num, toUnit).toFixed(precision);
    } else if (category === 'currency') {
      const fromRate = currentCategory.units[fromUnit].rate;
      const toRate = currentCategory.units[toUnit].rate;
      return (num * toRate / fromRate).toFixed(2);
    } else {
      const fromFactor = currentCategory.units[fromUnit].factor;
      const toFactor = currentCategory.units[toUnit].factor;
      const baseValue = num / fromFactor;
      return (baseValue * toFactor).toFixed(precision);
    }
  };

  const result = convert();

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addToFavorites = () => {
    const fav = {
      id: Date.now(),
      category,
      fromUnit,
      toUnit,
      timestamp: new Date().toLocaleTimeString()
    };
    setFavorites([fav, ...favorites]);
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  const addToHistory = () => {
    if (inputValue) {
      const histItem = {
        id: Date.now(),
        category,
        inputValue,
        fromUnit,
        toUnit,
        result,
        timestamp: new Date().toLocaleTimeString()
      };
      setHistory([histItem, ...history.slice(0, 19)]);
    }
  };

  const useFavorite = (fav) => {
    setCategory(fav.category);
    setFromUnit(fav.fromUnit);
    setToUnit(fav.toUnit);
    setShowFavorites(false);
  };

  const useHistoryItem = (item) => {
    setCategory(item.category);
    setInputValue(item.inputValue);
    setFromUnit(item.fromUnit);
    setToUnit(item.toUnit);
    setShowHistory(false);
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    const units = Object.keys(converters[newCategory].units);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
    setInputValue('');
  };

  useEffect(() => {
    if (inputValue) {
      addToHistory();
    }
  }, [result]);

  return (
    <div className={`min-h-screen transition-colors ${isDark ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50'} p-8`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className={`text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>
              Convertisseur Universel
            </h1>
            <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>Convertissez tout en temps réel</p>
          </div>
          <button
            onClick={() => setIsDark(!isDark)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${isDark ? 'bg-white/10 text-white' : 'bg-slate-900/10 text-slate-900'}`}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Category Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2 mb-8">
          {Object.entries(converters).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleCategoryChange(key)}
              className={`py-3 px-2 rounded-lg font-semibold transition text-sm ${
                category === key
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/50'
                  : isDark
                  ? 'bg-white/10 text-white/70 hover:bg-white/20 border border-white/20'
                  : 'bg-slate-900/10 text-slate-700 hover:bg-slate-900/20 border border-slate-900/20'
              }`}
            >
              {value.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Favorites & History */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${isDark ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/30' : 'bg-yellow-100 text-yellow-700 border border-yellow-300'}`}
          >
            <Star size={20} />
            Favoris ({favorites.length})
          </button>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${isDark ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30' : 'bg-purple-100 text-purple-700 border border-purple-300'}`}
          >
            <History size={20} />
            Historique ({history.length})
          </button>
        </div>

        {/* Favorites Panel */}
        {showFavorites && favorites.length > 0 && (
          <div className={`mb-8 p-6 rounded-xl border ${isDark ? 'bg-white/5 border-yellow-500/30' : 'bg-yellow-50 border-yellow-300'}`}>
            <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Vos favoris:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {favorites.map(fav => (
                <div
                  key={fav.id}
                  className={`flex items-center justify-between p-3 rounded-lg ${isDark ? 'bg-white/10 text-white' : 'bg-white text-slate-900'}`}
                >
                  <button
                    onClick={() => useFavorite(fav)}
                    className="flex-1 text-left hover:opacity-70 transition"
                  >
                    {converters[fav.category].units[fav.fromUnit].label} → {converters[fav.category].units[fav.toUnit].label}
                  </button>
                  <button onClick={() => removeFavorite(fav.id)} className="text-red-400 hover:text-red-300">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* History Panel */}
        {showHistory && history.length > 0 && (
          <div className={`mb-8 p-6 rounded-xl border ${isDark ? 'bg-white/5 border-purple-500/30' : 'bg-purple-50 border-purple-300'}`}>
            <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Historique:</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.map(item => (
                <div
                  key={item.id}
                  onClick={() => useHistoryItem(item)}
                  className={`p-3 rounded-lg cursor-pointer transition ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white hover:bg-purple-100 text-slate-900'}`}
                >
                  <p className="text-sm">{item.inputValue} {converters[item.category].units[item.fromUnit].label} = {item.result} {converters[item.category].units[item.toUnit].label}</p>
                  <p className={`text-xs ${isDark ? 'text-white/50' : 'text-slate-500'}`}>{item.timestamp}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Converter */}
        <div className={`backdrop-blur-md border rounded-2xl p-8 mb-8 ${isDark ? 'bg-white/10 border-white/20' : 'bg-white/60 border-slate-200'}`}>
          <h2 className={`text-2xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {converters[category].name}
          </h2>

          {/* Precision Slider */}
          <div className="mb-6 p-4 rounded-lg bg-white/10">
            <label className={`text-sm font-semibold block mb-2 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>
              Précision: {precision} décimales
            </label>
            <input
              type="range"
              min="0"
              max="8"
              value={precision}
              onChange={(e) => setPrecision(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-6">
            {/* From Unit */}
            <div>
              <label className={`text-sm font-semibold block mb-2 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>De:</label>
              <div className="flex gap-3">
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className={`px-4 py-3 rounded-lg border focus:outline-none focus:border-white/70 font-semibold w-48 ${isDark ? 'bg-white/10 text-white border-white/30' : 'bg-white text-slate-900 border-slate-300'}`}
                >
                  {Object.entries(converters[category].units).map(([key, unit]) => (
                    <option key={key} value={key}>{unit.label}</option>
                  ))}
                </select>
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Entrez une valeur..."
                  className={`flex-1 px-4 py-3 rounded-lg border focus:outline-none focus:border-white/70 text-lg ${isDark ? 'bg-white/10 text-white placeholder-white/50 border-white/30' : 'bg-white text-slate-900 placeholder-slate-500 border-slate-300'}`}
                />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapUnits}
                className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition"
              >
                <ArrowRightLeft size={24} />
              </button>
            </div>

            {/* To Unit */}
            <div>
              <label className={`text-sm font-semibold block mb-2 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>À:</label>
              <div className="flex gap-3">
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className={`px-4 py-3 rounded-lg border focus:outline-none focus:border-white/70 font-semibold w-48 ${isDark ? 'bg-white/10 text-white border-white/30' : 'bg-white text-slate-900 border-slate-300'}`}
                >
                  {Object.entries(converters[category].units).map(([key, unit]) => (
                    <option key={key} value={key}>{unit.label}</option>
                  ))}
                </select>
                <div className={`flex-1 px-4 py-3 rounded-lg border-2 flex items-center font-bold text-3xl ${isDark ? 'bg-gradient-to-r from-green-500/20 to-teal-500/20 border-green-500/30 text-white' : 'bg-green-50 border-green-300 text-green-900'}`}>
                  {result}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={copyResult}
                className={`py-3 font-bold rounded-lg transition flex items-center justify-center gap-2 ${isDark ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white hover:shadow-lg hover:shadow-green-500/50' : 'bg-green-500 text-white hover:bg-green-600'}`}
              >
                {copied ? (
                  <>
                    <Check size={20} />
                    Copié!
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    Copier
                  </>
                )}
              </button>
              <button
                onClick={addToFavorites}
                className={`py-3 font-bold rounded-lg transition flex items-center justify-center gap-2 ${isDark ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg hover:shadow-yellow-500/50' : 'bg-yellow-500 text-white hover:bg-yellow-600'}`}
              >
                <Star size={20} />
                Favori
              </button>
            </div>
          </div>
        </div>

        {/* Conversion Formula */}
        {inputValue && (
          <div className={`border rounded-xl p-6 ${isDark ? 'bg-white/5 border-white/20' : 'bg-slate-50 border-slate-300'}`}>
            <h3 className={`font-semibold mb-3 ${isDark ? 'text-white/70' : 'text-slate-700'}`}>Formule de conversion:</h3>
            <p className={`font-mono text-lg ${isDark ? 'text-white/90' : 'text-slate-900'}`}>
              <span className="text-cyan-400">{inputValue}</span>
              <span className={isDark ? 'text-white/50' : 'text-slate-500'}> {converters[category].units[fromUnit].label}</span>
              <span className={isDark ? 'text-white/70' : 'text-slate-700'}> = </span>
              <span className="text-green-400">{result}</span>
              <span className={isDark ? 'text-white/50' : 'text-slate-500'}> {converters[category].units[toUnit].label}</span>
            </p>
          </div>
        )}

        {/* Info */}
        <div className={`mt-8 text-center text-sm ${isDark ? 'text-white/50' : 'text-slate-600'}`}>
          💡 Les taux de change sont des taux approximatifs. Utilisez les taux officiels pour les transactions financières.
        </div>
      </div>
    </div>
  );
}