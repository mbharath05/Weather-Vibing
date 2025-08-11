/* Vibe Weather Pro — Offline Hackathon Edition
   - Fully offline dataset (vibeData)
   - Dynamic themes, emoji effects, gallery filters, localStorage
   - Easy to extend the `vibeData` object
*/

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Utility Helpers ----------
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const rand = arr => arr[Math.floor(Math.random() * arr.length)];
  const uid = () => Math.random().toString(36).slice(2, 9);

  // ---------- Vibe -> emoji mapping ----------
  const weatherIconMap = [{
    key: "rain",
    icon: "🌧️"
  }, {
    key: "rainy",
    icon: "🌧️"
  }, {
    key: "relax",
    icon: "😌"
  }, {
    key: "relaxed",
    icon: "😌"
  }, {
    key: "breez",
    icon: "🍃"
  }, {
    key: "breezy",
    icon: "🍃"
  }, {
    key: "sun",
    icon: "☀️"
  }, {
    key: "sunny",
    icon: "☀️"
  }, {
    key: "chill",
    icon: "🥶"
  }, {
    key: "coast",
    icon: "🌴"
  }, {
    key: "ener",
    icon: "⚡"
  }, {
    key: "cultur",
    icon: "📜"
  }, {
    key: "historic",
    icon: "🏛️"
  }, {
    key: "snow",
    icon: "❄️"
  }, {
    key: "storm",
    icon: "⛈️"
  }, {
    key: "fog",
    icon: "🌫️"
  }, {
    key: "hot",
    icon: "🔥"
  }];

  function getWeatherEmoji(vibe) {
    let s = vibe.toLowerCase();
    for (let m of weatherIconMap)
      if (s.includes(m.key)) return m.icon;
    // fallback: check keywords
    if (s.includes('&')) s = s.split('&').join(' ');
    const parts = s.split(' ');
    return parts.length ? (parts[0].length > 0 ? parts[0][0] : '⛅') : '⛅';
  }

  // ---------- Preloaded dataset (20+ states & 20+ cities) ----------
  // Extend this object to add more states/cities.
  const vibeData = {
    "kerala": {
      label: "Kerala 🌴",
      fun: "God's own country",
      cities: {
        "kochi": {
          label: "Kochi ⚓",
          vibe: "Rainy & Relaxed",
          suggestion: "Backwater houseboat ride",
          fun: "Queen of Arabian Sea"
        },
        "thiruvananthapuram": {
          label: "Thiruvananthapuram 🏛️",
          vibe: "Cultural & Breezy",
          suggestion: "Kovalam Beach sunset",
          fun: "City of temples"
        },
        "munnar": {
          label: "Munnar ⛰️",
          vibe: "Chilly & Scenic",
          suggestion: "Tea gardens walk",
          fun: "Lavish hill stations"
        }
      }
    },
    "maharashtra": {
      label: "Maharashtra 🌅",
      fun: "Bollywood & coast",
      cities: {
        "mumbai": {
          label: "Mumbai 🌇",
          vibe: "Energetic & Coastal",
          suggestion: "Marine Drive stroll",
          fun: "City never sleeps"
        },
        "pune": {
          label: "Pune 🏞️",
          vibe: "Pleasant & Academic",
          suggestion: "Cafes & street food",
          fun: "Cultural hub"
        },
        "nagpur": {
          label: "Nagpur 🍊",
          vibe: "Hot & Dry",
          suggestion: "Try local oranges",
          fun: "Geographical centre"
        }
      }
    },
    "tamilnadu": {
      label: "Tamil Nadu 🛕",
      fun: "Temple towns & coast",
      cities: {
        "chennai": {
          label: "Chennai 🏖️",
          vibe: "Coastal & Humid",
          suggestion: "Marina at sunrise",
          fun: "Filter coffee heaven"
        },
        "madurai": {
          label: "Madurai 🕉️",
          vibe: "Cultural & Hot",
          suggestion: "Meenakshi Temple visit",
          fun: "Ancient city vibes"
        },
        "ooty": {
          label: "Ooty 🌲",
          vibe: "Chilly & Breezy",
          suggestion: "Toy train ride",
          fun: "Queen of hill stations"
        }
      }
    },
    "karnataka": {
      label: "Karnataka 🌿",
      fun: "Silicon Valley & heritage",
      cities: {
        "bangalore": {
          label: "Bengaluru 💻",
          vibe: "Pleasant & Energetic",
          suggestion: "Brewery hop",
          fun: "Garden city"
        },
        "mysore": {
          label: "Mysore 🏰",
          vibe: "Cultural & Calm",
          suggestion: "Palace tour",
          fun: "Silk & sandalwood"
        },
        "mangalore": {
          label: "Mangaluru 🐚",
          vibe: "Coastal & Breezy",
          suggestion: "Beachside seafood",
          fun: "Port city"
        }
      }
    },
    "gujarat": {
      label: "Gujarat 🐄",
      fun: "Festivals & deserts",
      cities: {
        "ahmedabad": {
          label: "Ahmedabad 🕌",
          vibe: "Historic & Warm",
          suggestion: "Kite market in season",
          fun: "Sabarmati riverfront"
        },
        "vadodara": {
          label: "Vadodara 🎭",
          vibe: "Cultural & Calm",
          suggestion: "Laxmi Vilas Palace",
          fun: "Art festivals"
        }
      }
    },
    "rajasthan": {
      label: "Rajasthan 🏜️",
      fun: "Palaces & deserts",
      cities: {
        "jaipur": {
          label: "Jaipur 🏰",
          vibe: "Historic & Sunny",
          suggestion: "Amber Fort sunrise",
          fun: "Pink City charm"
        },
        "jaisalmer": {
          label: "Jaisalmer 🏜️",
          vibe: "Hot & Historic",
          suggestion: "Desert camping",
          fun: "Golden fort marvel"
        }
      }
    },
    "westbengal": {
      label: "West Bengal 🎨",
      fun: "Culture & cuisine",
      cities: {
        "kolkata": {
          label: "Kolkata 🛶",
          vibe: "Cultural & Rainy",
          suggestion: "Tram ride & sweets",
          fun: "Literary legacy"
        },
        "darjeeling": {
          label: "Darjeeling 🚂",
          vibe: "Chilly & Scenic",
          suggestion: "Tea estate tour",
          fun: "Toy train nostalgia"
        }
      }
    },
    "uttarpradesh": {
      label: "Uttar Pradesh 🪔",
      fun: "Pilgrimage & history",
      cities: {
        "varanasi": {
          label: "Varanasi 🕯️",
          vibe: "Spiritual & Calm",
          suggestion: "Ganga aarti",
          fun: "Ancient ghats"
        },
        "agra": {
          label: "Agra 🕌",
          vibe: "Historic & Sunny",
          suggestion: "Taj Mahal at dawn",
          fun: "Mughal history"
        }
      }
    },
    "punjab": {
      label: "Punjab 🛕",
      fun: "Food & festivals",
      cities: {
        "amritsar": {
          label: "Amritsar 🛕",
          vibe: "Historic & Energetic",
          suggestion: "Golden Temple visit",
          fun: "Langar community"
        }
      }
    },
    "haryana": {
      label: "Haryana 🌾",
      fun: "Countryside & city edges",
      cities: {
        "gurgaon": {
          label: "Gurugram 🏙️",
          vibe: "Energetic & Urban",
          suggestion: "Modern malls",
          fun: "Corporate skyline"
        }
      }
    },
    "bihar": {
      label: "Bihar 🌾",
      fun: "History & culture",
      cities: {
        "patna": {
          label: "Patna 🛶",
          vibe: "Historic & Warm",
          suggestion: "Golghar and riverfront",
          fun: "Antiquity"
        }
      }
    },
    "assam": {
      label: "Assam 🍃",
      fun: "Tea & wildlife",
      cities: {
        "guwahati": {
          label: "Guwahati 🌊",
          vibe: "Breezy & Rainy",
          suggestion: "Brahmaputra river views",
          fun: "Gateway to northeast"
        },
        "tezu": {
          label: "Tezu 🏞️",
          vibe: "Lush & Calm",
          suggestion: "Hill vistas",
          fun: "Less-traveled gem"
        }
      }
    },
    "odisha": {
      label: "Odisha 🌊",
      fun: "Beaches & temples",
      cities: {
        "puri": {
          label: "Puri 🐚",
          vibe: "Coastal & Festive",
          suggestion: "Rath Yatra season",
          fun: "Seafood & temples"
        }
      }
    },
    "telangana": {
      label: "Telangana 🌆",
      fun: "IT & heritage",
      cities: {
        "hyderabad": {
          label: "Hyderabad 🍗",
          vibe: "Historic & Energetic",
          suggestion: "Charminar & biryani",
          fun: "Pearl city charm"
        }
      }
    },
    "andhrapradesh": {
      label: "Andhra Pradesh 🚤",
      fun: "Shores & temples",
      cities: {
        "vizag": {
          label: "Visakhapatnam 🌊",
          vibe: "Coastal & Breezy",
          suggestion: "RK Beach sunset",
          fun: "Naval base & beaches"
        }
      }
    },
    "goa": {
      label: "Goa 🍹",
      fun: "Beaches & nightlife",
      cities: {
        "panaji": {
          label: "Panaji 🏝️",
          vibe: "Coastal & Relaxed",
          suggestion: "Latin Quarter stroll",
          fun: "Party & peace mix"
        },
        "calangute": {
          label: "Calangute 🏖️",
          vibe: "Sunny & Energetic",
          suggestion: "Beach shacks",
          fun: "Surf culture"
        }
      }
    },
    "manipur": {
      label: "Manipur 🌄",
      fun: "Lakes & crafts",
      cities: {
        "imphal": {
          label: "Imphal 🚣",
          vibe: "Calm & Cultural",
          suggestion: "Loktak Lake trip",
          fun: "Handloom tradition"
        }
      }
    },
    "mizoram": {
      label: "Mizoram 🌿",
      fun: "Hills & mist",
      cities: {
        "aizawl": {
          label: "Aizawl 🌫️",
          vibe: "Mist & Chilly",
          suggestion: "Hill viewpoints",
          fun: "Tribal culture"
        }
      }
    },
    "nagaland": {
      label: "Nagaland 🔥",
      fun: "Festivals & hills",
      cities: {
        "kohima": {
          label: "Kohima 🏞️",
          vibe: "Cultural & Cool",
          suggestion: "War cemetery visit",
          fun: "Festivals of tribes"
        }
      }
    },
    "jharkhand": {
      label: "Jharkhand ⛏️",
      fun: "Minerals & forests",
      cities: {
        "ranchi": {
          label: "Ranchi 🌲",
          vibe: "Breezy & Green",
          suggestion: "Waterfall trails",
          fun: "Natural escapes"
        }
      }
    }
  };

  // ---------- DOM Elements ----------
  const stateSelect = $('#stateSelect');
  const citySelect = $('#citySelect');
  const dateInput = $('#dateInput');
  const timeInput = $('#timeInput');
  const checkBtn = $('#checkBtn');
  const whispers = $('#whispers');
  const funBlock = $('#funBlock');
  const funText = $('#funText');
  const funTitle = $('#funTitle');
  const funIcon = $('#funIcon');
  const moodSlider = $('#moodSlider');
  const startBtn = $('#startBtn');
  const randomBtn = $('#randomBtn');
  const saveBtn = $('#saveBtn');
  const lastSearchEl = $('#lastSearch');
  const galleryEl = $('#gallery-content-list'); // CORRECTED ID
  const gallerySearch = $('#gallerySearch');
  const galleryFilter = $('#galleryFilter');
  const galleryReset = $('#galleryReset');

  const navLinks = $$('.nav-link');
  const pages = $$('.page');

  // ---------- Populate state select ----------
  function populateStates() {
    stateSelect.innerHTML = `<option value="">Select State</option>`;
    Object.keys(vibeData).forEach(k => {
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = vibeData[k].label;
      stateSelect.appendChild(opt);
    });
  }

  stateSelect.addEventListener('change', () => {
    citySelect.innerHTML = `<option value="">Select City</option>`;
    citySelect.disabled = true;
    const st = stateSelect.value;
    if (st && vibeData[st]) {
      Object.keys(vibeData[st].cities).forEach(c => {
        let opt = document.createElement('option');
        opt.value = c;
        opt.textContent = vibeData[st].cities[c].label;
        citySelect.appendChild(opt);
      });
      citySelect.disabled = false;
    }
  });

  // ---------- Save & Restore last search (localStorage) ----------
  function saveLastSearch(payload) {
    try {
      localStorage.setItem('vibe_last', JSON.stringify(payload));
      renderLastSearch();
    } catch (e) {}
  }

  function renderLastSearch() {
    try {
      const raw = localStorage.getItem('vibe_last');
      if (!raw) {
        lastSearchEl.textContent = 'No saved search yet.';
        return;
      }
      const obj = JSON.parse(raw);
      lastSearchEl.innerHTML = `Last: ${obj.cityLabel} — ${obj.vibe} on ${obj.date} ${obj.time}`;
    } catch (e) {
      lastSearchEl.textContent = 'No saved search yet.';
    }
  }

  // ---------- Theme management ----------
  function setThemeForVibe(vibe) {
    document.body.classList.remove('theme-sunny', 'theme-rainy', 'theme-breezy', 'theme-chilly', 'theme-energetic');
    const s = vibe.toLowerCase();
    if (s.includes('sun')) document.body.classList.add('theme-sunny'), $('#homeEmoji').textContent = '☀️';
    else if (s.includes('rain') || s.includes('monsoon')) document.body.classList.add('theme-rainy'), $('#homeEmoji').textContent = '🌧️';
    else if (s.includes('bree') || s.includes('coast')) document.body.classList.add('theme-breezy'), $('#homeEmoji').textContent = '🍃';
    else if (s.includes('chill') || s.includes('snow')) document.body.classList.add('theme-chilly'), $('#homeEmoji').textContent = '🥶';
    else document.body.classList.add('theme-energetic'), $('#homeEmoji').textContent = '⚡';
  }

  // ---------- Emoji effects (simple) ----------
  const effectsContainer = $('#effects');

  function clearEffects() {
    effectsContainer.innerHTML = '';
  }

  function spawnFloatingEmojis(emoji, count = 8) {
    clearEffects();
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'float-emoji';
      el.style.left = (10 + Math.random() * 80) + '%';
      el.style.top = (40 + Math.random() * 10) + '%';
      el.style.fontSize = `${12 + Math.random() * 24}px`;
      el.style.animationDuration = `${4 + Math.random() * 5}s`;
      el.textContent = emoji;
      effectsContainer.appendChild(el);
    }
    setTimeout(() => {
      clearEffects();
    }, 12000);
  }

  // ---------- Core functionality for checking vibe ----------
  function checkVibe(payload) {
    const {
      state,
      city,
      intensity
    } = payload;
    if (!state || !city) return;

    const cityData = vibeData[state].cities[city];
    $('#vibeLocation').textContent = cityData.label;
    $('#vibeText').textContent = cityData.vibe;
    $('#suggestion').textContent = cityData.suggestion;
    $('#funText').textContent = cityData.fun;

    const emoji = getWeatherEmoji(cityData.vibe);
    $('#mainEmoji').textContent = emoji;
    setThemeForVibe(cityData.vibe);
    spawnFloatingEmojis(emoji, intensity * 2);
  }

  function showPage(pageId) {
    pages.forEach(p => p.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));

    $(`#${pageId}`).classList.add('active');
    $(`.nav-link[data-page="${pageId}"]`).classList.add('active');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const pageId = link.dataset.page;
      showPage(pageId);
    });
  });

  startBtn.addEventListener('click', e => {
    e.preventDefault();
    const pageId = startBtn.dataset.page;
    showPage(pageId);
  });

  // ---------- Random button handler ----------
  randomBtn.addEventListener('click', () => {
    const states = Object.keys(vibeData);
    const randomState = rand(states);
    const cities = Object.keys(vibeData[randomState].cities);
    const randomCity = rand(cities);
    stateSelect.value = randomState;
    stateSelect.dispatchEvent(new Event('change'));
    setTimeout(() => {
      citySelect.value = randomCity;
      dateInput.value = new Date().toISOString().slice(0, 10);
      timeInput.value = new Date().toTimeString().slice(0, 5);
      moodSlider.value = 5;
      checkVibe({
        state: randomState,
        city: randomCity,
        date: dateInput.value,
        time: timeInput.value,
        intensity: 5
      });
      showPage('vibe');
    }, 120);
  });

  // ---------- Check vibe button handler ----------
  checkBtn.addEventListener('click', () => {
    const state = stateSelect.value;
    const city = citySelect.value;
    const date = dateInput.value;
    const time = timeInput.value;
    const intensity = moodSlider.value;

    if (!state || !city) {
      console.log('Please select a state and city.');
      return;
    }

    checkVibe({
      state,
      city,
      date,
      time,
      intensity
    });
    saveLastSearch({
      state: state,
      stateLabel: vibeData[state].label,
      city: city,
      cityLabel: vibeData[state].cities[city].label,
      vibe: vibeData[state].cities[city].vibe,
      date: date,
      time: time,
      savedAt: Date.now()
    });
  });

  // ---------- Saved search buttons handler ----------
  const savedSearchesEl = $('#savedSearches');

  function renderSavedSearches() {
    savedSearchesEl.innerHTML = '';
    const raw = localStorage.getItem('vibe_history');
    if (!raw) return;
    const history = JSON.parse(raw);
    history.slice().reverse().forEach(item => {
      const div = document.createElement('div');
      div.className = 'search-item';
      div.innerHTML = `<div class="search-item-state">${item.stateLabel.split(' ')[0]}</div><div class="search-item-city">${item.cityLabel}</div><div class="search-item-vibe">${item.vibe}</div>`;
      savedSearchesEl.appendChild(div);
      div.addEventListener('click', () => {
        stateSelect.value = item.stateKey;
        stateSelect.dispatchEvent(new Event('change'));
        setTimeout(() => {
          citySelect.value = item.cityKey;
          dateInput.value = new Date().toISOString().slice(0, 10);
          timeInput.value = new Date().toTimeString().slice(0, 5);
          moodSlider.value = 5;
          checkVibe({
            state: item.stateKey,
            city: item.cityKey,
            date: dateInput.value,
            time: timeInput.value,
            intensity: 5
          });
          showPage('vibe');
        }, 120);
      });
    });
  }

  // Save search handler
  saveBtn.addEventListener('click', () => {
    const state = stateSelect.value;
    const city = citySelect.value;
    const date = dateInput.value;
    const time = timeInput.value;
    if (!state || !city) return;

    let history = [];
    try {
      const raw = localStorage.getItem('vibe_history');
      if (raw) history = JSON.parse(raw);
    } catch (e) {}

    history.push({
      stateKey: state,
      stateLabel: vibeData[state].label,
      cityKey: city,
      cityLabel: vibeData[state].cities[city].label,
      vibe: vibeData[state].cities[city].vibe,
      date: date,
      time: time,
      savedAt: Date.now()
    });
    localStorage.setItem('vibe_history', JSON.stringify(history));
    renderSavedSearches();
  });

  // ---------- Gallery ----------
  let flatCities = [];

  function buildFlatCityList() {
    const list = [];
    for (const stateKey in vibeData) {
      const state = vibeData[stateKey];
      for (const cityKey in state.cities) {
        const city = state.cities[cityKey];
        list.push({
          stateKey,
          cityKey,
          stateLabel: state.label,
          cityLabel: city.label,
          vibe: city.vibe,
          fun: city.fun,
          suggestion: city.suggestion,
          emoji: getWeatherEmoji(city.vibe)
        });
      }
    }
    return list;
  }

  function renderGallery(list) {
    galleryEl.innerHTML = '';
    list.forEach(item => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.innerHTML = `
            <div class="gallery-emoji">${item.emoji}</div>
            <div class="gallery-name">${item.cityLabel.split(' ')[0]}</div>
            <div class="gallery-desc">${item.vibe}</div>
          `;
      galleryEl.appendChild(div);
      div.addEventListener('click', () => {
        stateSelect.value = item.stateKey;
        stateSelect.dispatchEvent(new Event('change'));
        setTimeout(() => {
          citySelect.value = item.cityKey;
          dateInput.value = new Date().toISOString().slice(0, 10);
          timeInput.value = new Date().toTimeString().slice(0, 5);
          moodSlider.value = 5;
          checkVibe({
            state: item.stateKey,
            city: item.cityKey,
            date: dateInput.value,
            time: timeInput.value,
            intensity: 5
          });
          showPage('vibe');
        }, 120);
      });
    });
  }

  function populateGalleryFilter() {
    const uniqueVibes = [...new Set(flatCities.map(c => c.vibe))];
    uniqueVibes.sort();
    galleryFilter.innerHTML = '<option value="">All Vibes</option>';
    uniqueVibes.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      galleryFilter.appendChild(opt);
    });
  }

  function filterGallery() {
    const searchTerm = gallerySearch.value.toLowerCase();
    const filterTerm = galleryFilter.value.toLowerCase();

    const filteredList = flatCities.filter(item => {
      const cityMatch = item.cityLabel.toLowerCase().includes(searchTerm) || item.stateLabel.toLowerCase().includes(searchTerm);
      const vibeMatch = item.vibe.toLowerCase().includes(searchTerm);
      const filterMatch = !filterTerm || item.vibe.toLowerCase().includes(filterTerm);
      return (cityMatch || vibeMatch) && filterMatch;
    });
    renderGallery(filteredList);
  }

  gallerySearch.addEventListener('input', filterGallery);
  galleryFilter.addEventListener('change', filterGallery);
  galleryReset.addEventListener('click', () => {
    gallerySearch.value = '';
    galleryFilter.value = '';
    renderGallery(flatCities);
  });

  // ---------- Init ----------
  populateStates();
  flatCities = buildFlatCityList();
  renderGallery(flatCities);
  populateGalleryFilter();
  renderLastSearch();
  renderSavedSearches();

  const defaultState = Object.keys(vibeData)[0];
  const defaultCity = Object.keys(vibeData[defaultState].cities)[0];
  checkVibe({
    state: defaultState,
    city: defaultCity,
    intensity: 5
  });
  showPage('home');
});
