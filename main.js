// Global variables
let cropsData = [];
let marketData = [];
let fertilizerData = [];
let pestsData = [];
let plannerData = [];

// ✅ Backend Base URL
const API_BASE = "https://minhajproject.42web.io/";

// Weather API configuration
const WEATHER_API_KEY = 'd6fd05d680bafd1a0a6ef3b9469e6f4d';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// =========================
// 🌾 CROPS MODULE
// =========================
function loadCropDropdown() {
  fetch(API_BASE + "crops/fetch_crops.php")
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("crop-select");
      if (!select) return;
      select.innerHTML = "<option value=''>-- Select Crop --</option>";
      data.forEach(crop => {
        const opt = document.createElement("option");
        opt.value = crop.id;
        opt.textContent = crop.name;
        select.appendChild(opt);
      });
      cropsData = data; // Store for other functions
      displayCrops(cropsData); // Display crops if grid exists
    })
    .catch(err => {
      console.error("Error loading crops:", err);
      cropsData = getDefaultCropsData();
      displayCrops(cropsData);
    });
}

// =========================
// 🌱 FERTILIZER MODULE
// =========================
function loadFertilizerDropdown() {
  fetch(API_BASE + "fertilizer/fetch_fertilizers.php")
    .then(res => res.json())
    .then(data => {
      const select = document.getElementById("fertilizer-select");
      if (!select) return;
      select.innerHTML = "<option value=''>-- Select Fertilizer --</option>";
      data.forEach(f => {
        const opt = document.createElement("option");
        opt.value = f.id;
        opt.textContent = f.name;
        select.appendChild(opt);
      });
      fertilizerData = data; // Store for other functions
    })
    .catch(err => {
      console.error("Error loading fertilizers:", err);
      fertilizerData = getDefaultFertilizerData();
    });
}

// =========================
// 🛒 MARKET MODULE
// =========================
function loadMarketTable() {
  fetch(API_BASE + "market/fetch_market.php")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("market-table-body");
      if (!tbody) return;
      tbody.innerHTML = "";
      data.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${item.crop_name}</td>
          <td>${item.price} BDT</td>
          <td>${item.location}</td>
        `;
        tbody.appendChild(tr);
      });
      marketData = data; // Store for other functions
      displayMarketPrices(marketData);
    })
    .catch(err => {
      console.error("Error loading market:", err);
      marketData = getDefaultMarketData();
      displayMarketPrices(marketData);
    });
}

// =========================
// 📅 PLANNER MODULE
// =========================
function loadPlannerTasks() {
  fetch(API_BASE + "planner/fetch_planner.php")
    .then(res => res.json())
    .then(data => {
      const ul = document.getElementById("planner-tasks");
      if (!ul) return;
      ul.innerHTML = "";
      data.forEach(plan => {
        const li = document.createElement("li");
        li.textContent = `${plan.date}: ${plan.task} (${plan.details})`;
        ul.appendChild(li);
      });
      plannerData = data; // Store for other functions
      displayMonthPlanner(new Date().getMonth() + 1);
    })
    .catch(err => {
      console.error("Error loading planner:", err);
      plannerData = getDefaultPlannerData();
      displayMonthPlanner(new Date().getMonth() + 1);
    });
}

// =========================
// 🐛 PESTS MODULE
// =========================
function loadPestsTable() {
  fetch(API_BASE + "pests/fetch_pests.php")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("pests-table-body");
      if (!tbody) return;
      tbody.innerHTML = "";
      data.forEach(pest => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${pest.name}</td>
          <td>${pest.crop}</td>
          <td>${pest.control}</td>
        `;
        tbody.appendChild(tr);
      });
      pestsData = data; // Store for other functions
      loadPests(pestsData[0]?.crop || "ধান");
    })
    .catch(err => {
      console.error("Error loading pests:", err);
      pestsData = getDefaultPestsData();
      loadPests(pestsData[0]?.crop || "ধান");
    });
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Weather functions
async function loadWeather(city) {
    try {
        const response = await fetch(`${WEATHER_API_URL}?q=${city}&appid=${WEATHER_API_KEY}&units=metric`);
        const data = await response.json();
        
        if (response.ok) {
            displayWeather(data);
            displayWeatherAdvice(data);
        } else {
            displayWeatherError();
        }
    } catch (error) {
        console.error('Weather API error:', error);
        displayWeatherError();
    }
}

function displayWeather(data) {
    const weatherWidget = document.getElementById('weatherWidget');
    const weatherCard = document.getElementById('weatherCard');
    
    const weatherHTML = `
        <div class="weather-info">
            <div class="weather-main">
                <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
                <div class="weather-icon">${getWeatherIcon(data.weather[0].main)}</div>
            </div>
            <div class="weather-desc">${getWeatherDescription(data.weather[0].main)}</div>
            <div class="weather-details">
                <div class="weather-detail">
                    <strong>${data.main.humidity}%</strong>
                    <span>আর্দ্রতা</span>
                </div>
                <div class="weather-detail">
                    <strong>${Math.round(data.wind.speed)} km/h</strong>
                    <span>বাতাস</span>
                </div>
                <div class="weather-detail">
                    <strong>${data.main.feels_like}°C</strong>
                    <span>অনুভূতি</span>
                </div>
            </div>
        </div>
    `;
    
    if (weatherWidget) weatherWidget.innerHTML = weatherHTML;
    if (weatherCard) weatherCard.innerHTML = weatherHTML;
}

function displayWeatherAdvice(data) {
    const weatherAdvice = document.getElementById('weatherAdvice');
    if (!weatherAdvice) return;
    
    const advice = getWeatherAdvice(data);
    weatherAdvice.innerHTML = `
        <h4>কৃষি পরামর্শ</h4>
        <p>${advice}</p>
    `;
}

function displayWeatherError() {
    const weatherWidget = document.getElementById('weatherWidget');
    const weatherCard = document.getElementById('weatherCard');
    
    const errorHTML = '<div class="error-message">আবহাওয়া তথ্য লোড করতে সমস্যা হয়েছে</div>';
    
    if (weatherWidget) weatherWidget.innerHTML = errorHTML;
    if (weatherCard) weatherCard.innerHTML = errorHTML;
}

function getWeatherIcon(weather) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️'
    };
    return icons[weather] || '🌤️';
}

function getWeatherDescription(weather) {
    const descriptions = {
        'Clear': 'পরিষ্কার আকাশ',
        'Clouds': 'মেঘলা',
        'Rain': 'বৃষ্টি',
        'Drizzle': 'হালকা বৃষ্টি',
        'Thunderstorm': 'ঝড়বৃষ্টি',
        'Snow': 'তুষারপাত',
        'Mist': 'কুয়াশা',
        'Fog': 'ঘন কুয়াশা'
    };
    return descriptions[weather] || 'পরিবর্তনশীল';
}

function getWeatherAdvice(data) {
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const weather = data.weather[0].main;
    
    if (weather === 'Rain') {
        return 'বৃষ্টির কারণে ক্ষেত থেকে পানি নিষ্কাশনের ব্যবস্থা করুন। নতুন বীজ রোপণ স্থগিত রাখুন।';
    } else if (temp > 30) {
        return 'উচ্চ তাপমাত্রায় ফসলে পর্যাপ্ত পানি দিন। দুপুরে সেচ এড়িয়ে চলুন।';
    } else if (humidity > 80) {
        return 'উচ্চ আর্দ্রতায় ফসলে ছত্রাকজনিত রোগের সম্ভাবনা। প্রতিরোধমূলক ব্যবস্থা নিন।';
    } else if (temp < 15) {
        return 'কম তাপমাত্রায় ফসল সুরক্ষার জন্য প্রয়োজনীয় ব্যবস্থা নিন।';
    }
    return 'আবহাওয়া কৃষিকাজের জন্য উপযুক্ত। নিয়মিত ক্ষেত পরিদর্শন করুন।';
}

// Crops functions
function loadCrops() {
    const cropsGrid = document.getElementById('cropsGrid');
    if (!cropsGrid) return;
    
    if (cropsData.length === 0) {
        cropsGrid.innerHTML = '<div class="loading-message">কোন ফসলের তথ্য পাওয়া যায়নি</div>';
        return;
    }
    
    displayCrops(cropsData);
}

function displayCrops(crops) {
    const cropsGrid = document.getElementById('cropsGrid');
    if (!cropsGrid) return;
    
    const cropsHTML = crops.map(crop => `
        <div class="crop-card" onclick="showCropModal(${crop.id})">
            <img src="${crop.image || 'https://images.pexels.com/photos/96715/pexels-photo-96715.jpeg'}" alt="${crop.name}" class="crop-image">
            <div class="crop-info">
                <h3 class="crop-name">${crop.name}</h3>
                <div class="crop-meta">
                    <span class="meta-tag">${crop.season || 'N/A'}</span>
                    <span class="meta-tag">${crop.region || 'N/A'}</span>
                </div>
                <p class="crop-description">${(crop.soilPrepBn || 'No description available').substring(0, 100)}...</p>
            </div>
        </div>
    `).join('');
    
    cropsGrid.innerHTML = cropsHTML;
}

function setupFilters() {
    const seasonFilter = document.getElementById('seasonFilter');
    const regionFilter = document.getElementById('regionFilter');
    const searchInput = document.getElementById('searchInput');
    
    if (seasonFilter) {
        seasonFilter.addEventListener('change', filterCrops);
    }
    if (regionFilter) {
        regionFilter.addEventListener('change', filterCrops);
    }
    if (searchInput) {
        searchInput.addEventListener('input', filterCrops);
    }
}

function filterCrops() {
    const season = document.getElementById('seasonFilter')?.value || '';
    const region = document.getElementById('regionFilter')?.value || '';
    const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    let filteredCrops = cropsData.filter(crop => {
        const matchSeason = !season || crop.season === season;
        const matchRegion = !region || crop.region === region;
        const matchSearch = !search || crop.name.toLowerCase().includes(search);
        
        return matchSeason && matchRegion && matchSearch;
    });
    
    displayCrops(filteredCrops);
}

function showCropModal(cropId) {
    const crop = cropsData.find(c => c.id === cropId);
    if (!crop) return;
    
    const modal = document.getElementById('cropModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-crop-header">
            <img src="${crop.image || 'https://images.pexels.com/photos/96715/pexels-photo-96715.jpeg'}" alt="${crop.name}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
            <h2>${crop.name}</h2>
            <div class="crop-meta">
                <span class="meta-tag">${crop.season || 'N/A'}</span>
                <span class="meta-tag">${crop.region || 'N/A'}</span>
            </div>
        </div>
        <div class="modal-crop-content">
            <h4>মাটি প্রস্তুতি:</h4>
            <p>${crop.soilPrepBn || 'No description available'}</p>
        </div>
    `;
    
    modal.style.display = 'block';
    
    document.getElementById('closeModal').onclick = () => {
        modal.style.display = 'none';
    };
    
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}

// Fertilizer Calculator
function loadFertilizerCalculator() {
    loadCropOptions();
    setupFertilizerForm();
}

function loadCropOptions() {
    const cropSelect = document.getElementById('cropSelect');
    if (!cropSelect) return;
    
    cropSelect.innerHTML = '<option value="">ফসল নির্বাচন করুন</option>' +
        cropsData.map(crop => `<option value="${crop.name}">${crop.name}</option>`).join('');
}

function setupFertilizerForm() {
    const form = document.getElementById('fertilizerForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateFertilizer();
    });
}

function calculateFertilizer() {
    const cropName = document.getElementById('cropSelect').value;
    const landSize = parseFloat(document.getElementById('landSize').value);
    
    if (!cropName || !landSize) {
        alert('সব তথ্য পূরণ করুন');
        return;
    }
    
    const fertilizerInfo = fertilizerData.find(f => f.name === cropName);
    if (!fertilizerInfo) {
        alert('এই ফসলের জন্য সার তথ্য পাওয়া যায়নি');
        return;
    }
    
    const ureaTotal = fertilizerInfo.ureaKgPerBigha * landSize;
    const dapTotal = fertilizerInfo.dapKgPerBigha * landSize;
    const mopTotal = fertilizerInfo.mopKgPerBigha * landSize;
    
    const resultContent = document.getElementById('resultContent');
    resultContent.innerHTML = `
        <div class="result-item">
            <span>ইউরিয়া সার:</span>
            <strong>${ureaTotal.toFixed(1)} কেজি</strong>
        </div>
        <div class="result-item">
            <span>ডিএপি সার:</span>
            <strong>${dapTotal.toFixed(1)} কেজি</strong>
        </div>
        <div class="result-item">
            <span>এমওপি সার:</span>
            <strong>${mopTotal.toFixed(1)} কেজি</strong>
        </div>
        <div class="result-schedule">
            <h4>প্রয়োগের সময়সূচী:</h4>
            <p>${fertilizerInfo.scheduleBn}</p>
        </div>
    `;
    
    document.getElementById('calculatorResult').style.display = 'block';
    loadPests(cropName);
}

function loadPests(cropName) {
    const pestSection = document.getElementById('pestSection');
    const pestGrid = document.getElementById('pestGrid');
    
    if (!pestSection || !pestGrid) return;
    
    const cropPests = pestsData.filter(pest => pest.crop === cropName);
    
    if (cropPests.length === 0) {
        pestSection.style.display = 'none';
        return;
    }
    
    const pestsHTML = cropPests.map(pest => `
        <div class="pest-card">
            <h4 class="pest-name">${pest.name}</h4>
            <div class="pest-symptoms">
                <h5>লক্ষণ:</h5>
                <p>${pest.symptomsBn || pest.control}</p>
            </div>
            <div class="pest-treatment">
                <h5>প্রতিকার:</h5>
                <p>${pest.control}</p>
            </div>
        </div>
    `).join('');
    
    pestGrid.innerHTML = pestsHTML;
    pestSection.style.display = 'block';
}

// Planner functions
function loadPlanner() {
    const currentMonth = new Date().getMonth() + 1;
    displayCurrentMonth(currentMonth);
    displayMonthPlanner(currentMonth);
}

function setupMonthSelector() {
    const monthButtons = document.querySelectorAll('.month-btn');
    monthButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const month = parseInt(this.dataset.month);
            
            monthButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            displayMonthPlanner(month);
        });
    });
}

function displayCurrentMonth(month) {
    const currentMonthInfo = document.getElementById('currentMonthInfo');
    if (!currentMonthInfo) return;
    
    const monthNames = [
        '', 'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
        'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
    ];
    
    const currentMonthData = plannerData.filter(p => p.month === month);
    
    currentMonthInfo.innerHTML = `
        <h3>${monthNames[month]} মাসের কার্যক্রম</h3>
        <p>এই মাসে ${currentMonthData.length}টি কৃষিকাজ পরিকল্পনা রয়েছে।</p>
    `;
}

function displayMonthPlanner(month) {
    const plannerContent = document.getElementById('plannerContent');
    if (!plannerContent) return;
    
    const monthData = plannerData.filter(p => p.month === month);
    
    if (monthData.length === 0) {
        plannerContent.innerHTML = '<div class="loading-message">এই মাসের জন্য কোন পরিকল্পনা নেই</div>';
        return;
    }
    
    const plannerHTML = monthData.map(plan => `
        <div class="planner-item">
            <h4 class="planner-crop">${plan.task}</h4>
            <span class="planner-action">${plan.date}</span>
            <p>${plan.details}</p>
        </div>
    `).join('');
    
    plannerContent.innerHTML = plannerHTML;
}

// Market functions
function displayMarketPrices(prices) {
    const marketGrid = document.getElementById('marketGrid');
    if (!marketGrid) return;
    
    if (prices.length === 0) {
        marketGrid.innerHTML = '<div class="loading-message">বাজার দরের তথ্য পাওয়া যায়নি</div>';
        return;
    }
    
    const marketHTML = prices.map(price => `
        <div class="market-card">
            <div class="market-info">
                <h3 class="market-crop">${price.crop_name}</h3>
                <div class="market-meta">
                    <span class="meta-tag">${price.location}</span>
                    <span class="meta-tag">${price.date || 'N/A'}</span>
                </div>
                <div class="market-price">৳${price.price}/কেজি</div>
            </div>
        </div>
    `).join('');
    
    marketGrid.innerHTML = marketHTML;
}

function setupMarketFilters() {
    loadMarketFilterOptions();
    setupMarketFilterEvents();
}

function loadMarketFilterOptions() {
    const cropFilter = document.getElementById('cropFilter');
    const regionFilter = document.getElementById('regionFilter');
    
    if (cropFilter) {
        const uniqueCrops = [...new Set(marketData.map(m => m.crop_name))];
        cropFilter.innerHTML = '<option value="">সব ফসল</option>' +
            uniqueCrops.map(crop => `<option value="${crop}">${crop}</option>`).join('');
    }
    
    if (regionFilter) {
        const uniqueRegions = [...new Set(marketData.map(m => m.location))];
        regionFilter.innerHTML = '<option value="">সব অঞ্চল</option>' +
            uniqueRegions.map(region => `<option value="${region}">${region}</option>`).join('');
    }
}

function setupMarketFilterEvents() {
    const cropFilter = document.getElementById('cropFilter');
    const regionFilter = document.getElementById('regionFilter');
    const refreshBtn = document.getElementById('refreshPrices');
    
    if (cropFilter) {
        cropFilter.addEventListener('change', filterMarketPrices);
    }
    if (regionFilter) {
        regionFilter.addEventListener('change', filterMarketPrices);
    }
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshMarketPrices);
    }
}

function filterMarketPrices() {
    const crop = document.getElementById('cropFilter')?.value || '';
    const region = document.getElementById('regionFilter')?.value || '';
    
    let filteredPrices = marketData.filter(price => {
        const matchCrop = !crop || price.crop_name === crop;
        const matchRegion = !region || price.location === region;
        return matchCrop && matchRegion;
    });
    
    displayMarketPrices(filteredPrices);
}

function refreshMarketPrices() {
    loadMarketTable();
    alert('বাজার দর আপডেট হয়েছে');
}

// Statistics
function loadStatistics() {
    const cropCount = document.getElementById('cropCount');
    const marketCount = document.getElementById('marketCount');
    
    if (cropCount) {
        cropCount.textContent = `${cropsData.length}+`;
    }
    if (marketCount) {
        marketCount.textContent = `${marketData.length}+`;
    }
}

// Admin functions
function checkAdminLogin() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    const loginSection = document.getElementById('loginSection');
    const adminDashboard = document.getElementById('adminDashboard');
    
    if (isLoggedIn) {
        if (loginSection) loginSection.style.display = 'none';
        if (adminDashboard) adminDashboard.style.display = 'block';
        loadAdminData();
    } else {
        if (loginSection) loginSection.style.display = 'block';
        if (adminDashboard) adminDashboard.style.display = 'none';
    }
}

function setupAdminPanel() {
    setupLoginForm();
    setupAdminTabs();
    setupAdminForms();
}

function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        adminLogin();
    });
}

function adminLogin() {
    const email = document.getElementById('adminEmail').value;
    const password = document.getElementById('adminPassword').value;
    
    if (email === 'admin@example.com' && password === 'Admin@123') {
        localStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('adminDashboard').style.display = 'block';
        loadAdminData();
    } else {
        alert('ভুল ইমেইল অথবা পাসওয়ার্ড');
    }
}

function setupAdminTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('adminLoggedIn');
            location.reload();
        });
    }
}

function setupAdminForms() {
    const addCropForm = document.getElementById('addCropForm');
    if (addCropForm) {
        addCropForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewCrop();
        });
    }
    
    const addMarketForm = document.getElementById('addMarketForm');
    if (addMarketForm) {
        addMarketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewMarketPrice();
        });
    }
    
    const addFertilizerForm = document.getElementById('addFertilizerForm');
    if (addFertilizerForm) {
        addFertilizerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewFertilizer();
        });
    }
    
    const addPlannerForm = document.getElementById('addPlannerForm');
    if (addPlannerForm) {
        addPlannerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewPlanner();
        });
    }
}

function loadAdminData() {
    loadAdminCropsTable();
    loadAdminMarketTable();
}

function loadAdminCropsTable() {
    const tableBody = document.getElementById('cropsTableBody');
    if (!tableBody) return;
    
    const tableHTML = cropsData.map(crop => `
        <tr>
            <td>${crop.name}</td>
            <td>${crop.season || 'N/A'}</td>
            <td>${crop.region || 'N/A'}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editCrop(${crop.id})">সম্পাদনা</button>
                <button class="action-btn delete-btn" onclick="deleteCrop(${crop.id})">মুছুন</button>
            </td>
        </tr>
    `).join('');
    
    tableBody.innerHTML = tableHTML;
}

function loadAdminMarketTable() {
    const tableBody = document.getElementById('marketTableBody');
    if (!tableBody) return;
    
    const tableHTML = marketData.map((market, index) => `
        <tr>
            <td>${market.crop_name}</td>
            <td>${market.location}</td>
            <td>৳${market.price}</td>
            <td>${market.date || 'N/A'}</td>
            <td>
                <button class="action-btn delete-btn" onclick="deleteMarketPrice(${index})">মুছুন</button>
            </td>
        </tr>
    `).join('');
    
    tableBody.innerHTML = tableHTML;
}

function addNewCrop() {
    const newCrop = {
        id: Date.now(),
        name: document.getElementById('cropName').value,
        season: document.getElementById('cropSeason').value,
        region: document.getElementById('cropRegion').value,
        soilPrepBn: document.getElementById('soilPrep').value,
        image: document.getElementById('cropImage').value
    };
    
    fetch(API_BASE + "crops/add_crop.php", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCrop)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            cropsData.push(newCrop);
            loadAdminCropsTable();
            document.getElementById('addCropForm').reset();
            alert('নতুন ফসল যোগ করা হয়েছে');
        } else {
            alert('ফসল যোগ করতে সমস্যা: ' + data.message);
        }
    })
    .catch(err => console.error("Error adding crop:", err));
}

function addNewMarketPrice() {
    const newMarket = {
        crop_name: document.getElementById('marketCrop').value,
        location: document.getElementById('marketRegion').value,
        price: parseFloat(document.getElementById('marketPrice').value),
        date: document.getElementById('marketDate').value
    };
    
    fetch(API_BASE + "market/add_market.php", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMarket)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            marketData.push(newMarket);
            loadAdminMarketTable();
            document.getElementById('addMarketForm').reset();
            alert('নতুন বাজার দর যোগ করা হয়েছে');
        } else {
            alert('বাজার দর যোগ করতে সমস্যা: ' + data.message);
        }
    })
    .catch(err => console.error("Error adding market price:", err));
}

function addNewFertilizer() {
    const newFertilizer = {
        name: document.getElementById('fertilizerCrop').value,
        ureaKgPerBigha: parseFloat(document.getElementById('ureaAmount').value),
        dapKgPerBigha: parseFloat(document.getElementById('dapAmount').value),
        mopKgPerBigha: parseFloat(document.getElementById('mopAmount').value),
        scheduleBn: document.getElementById('fertilizerSchedule').value
    };
    
    fetch(API_BASE + "fertilizer/add_fertilizer.php", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFertilizer)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            fertilizerData.push(newFertilizer);
            document.getElementById('addFertilizerForm').reset();
            alert('সার তথ্য যোগ করা হয়েছে');
        } else {
            alert('সার তথ্য যোগ করতে সমস্যা: ' + data.message);
        }
    })
    .catch(err => console.error("Error adding fertilizer:", err));
}

function addNewPlanner() {
    const newPlanner = {
        month: parseInt(document.getElementById('plannerMonth').value),
        task: document.getElementById('plannerCrop').value,
        details: document.getElementById('plannerNotes').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    fetch(API_BASE + "planner/add_planner.php", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPlanner)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            plannerData.push(newPlanner);
            document.getElementById('addPlannerForm').reset();
            alert('পরিকল্পনা যোগ করা হয়েছে');
        } else {
            alert('পরিকল্পনা যোগ করতে সমস্যা: ' + data.message);
        }
    })
    .catch(err => console.error("Error adding planner:", err));
}

function deleteCrop(cropId) {
    if (confirm('আপনি কি নিশ্চিত এই ফসলের তথ্য মুছে ফেলতে চান?')) {
        fetch(API_BASE + "crops/delete_crop.php", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: cropId })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                cropsData = cropsData.filter(crop => crop.id !== cropId);
                loadAdminCropsTable();
                alert('ফসলের তথ্য মুছে ফেলা হয়েছে');
            } else {
                alert('ফসল মুছতে সমস্যা: ' + data.message);
            }
        })
        .catch(err => console.error("Error deleting crop:", err));
    }
}

function deleteMarketPrice(index) {
    if (confirm('আপনি কি নিশ্চিত এই বাজার দর মুছে ফেলতে চান?')) {
        const marketItem = marketData[index];
        fetch(API_BASE + "market/delete_market.php", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: marketItem.id })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                marketData.splice(index, 1);
                loadAdminMarketTable();
                alert('বাজার দর মুছে ফেলা হয়েছে');
            } else {
                alert('বাজার দর মুছতে সমস্যা: ' + data.message);
            }
        })
        .catch(err => console.error("Error deleting market price:", err));
    }
}

// Default data functions
function getDefaultCropsData() {
    return [
        {
            id: 1,
            name: "ধান",
            season: "বোরো",
            region: "সারাদেশ",
            soilPrepBn: "জমি ৩-৪টি চাষ ও মই দিয়ে মসৃণ করতে হবে। জমিতে পানি ধরে রাখার ব্যবস্থা করতে হবে। জৈব সার প্রয়োগ করলে ভালো ফলাফল পাওয়া যায়।",
            image: "https://images.pexels.com/photos/236715/pexels-photo-236715.jpeg"
        },
        {
            id: 2,
            name: "গম",
            season: "রবি",
            region: "উত্তরবঙ্গ",
            soilPrepBn: "জমি গভীর চাষ করে মসৃণ করতে হবে। সেচ ও নিষ্কাশনের ব্যবস্থা রাখতে হবে। বীজ বপনের আগে জমি সমতল করতে হবে।",
            image: "https://images.pexels.com/photos/461960/pexels-photo-461960.jpeg"
        },
        {
            id: 3,
            name: "ভুট্টা",
            season: "খরিফ",
            region: "মধ্যবঙ্গ",
            soilPrepBn: "দোঁআশ মাটি ভুট্টা চাষের জন্য উত্তম। জমি ২-৩টি চাষ দিয়ে প্রস্তুত করতে হবে। জৈব ও রাসায়নিক সার মিশিয়ে দিতে হবে।",
            image: "https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg"
        }
    ];
}

function getDefaultMarketData() {
    return [
        { crop_name: "ধান", location: "ঢাকা", price: 45, date: "2025-01-15" },
        { crop_name: "গম", location: "রংপুর", price: 52, date: "2025-01-15" },
        { crop_name: "ভুট্টা", location: "বরিশাল", price: 35, date: "2025-01-15" },
        { crop_name: "আলু", location: "মুন্সিগঞ্জ", price: 25, date: "2025-01-15" },
        { crop_name: "পেঁয়াজ", location: "ফরিদপুর", price: 65, date: "2025-01-15" }
    ];
}

function getDefaultFertilizerData() {
    return [
        {
            name: "ধান",
            ureaKgPerBigha: 45,
            dapKgPerBigha: 25,
            mopKgPerBigha: 20,
            scheduleBn: "চারা রোপণের ১৫ দিন পর প্রথম কিস্তি, ৩০ দিন পর দ্বিতীয় কিস্তি এবং ৪৫ দিন পর শেষ কিস্তি প্রয়োগ করুন।"
        },
        {
            name: "গম",
            ureaKgPerBigha: 40,
            dapKgPerBigha: 30,
            mopKgPerBigha: 15,
            scheduleBn: "বীজ বপনের সময় ডিএপি ও এমওপি পুরোটা, ইউরিয়া ২ কিস্তিতে - বপনের ২০ ও ৪০ দিন পর প্রয়োগ করুন।"
        }
    ];
}

function getDefaultPestsData() {
    return [
        {
            crop: "ধান",
            name: "বাদামী শিষ পোকা",
            symptomsBn: "গাছের নিচের দিকে বাদামী রঙের ছোট পোকা, পাতা হলুদ হয়ে যাওয়া",
            control: "নিম তেল ছিটানো, আক্রান্ত অংশ পরিষ্কার করা, প্রয়োজনে অনুমোদিত কীটনাশক ব্যবহার"
        },
        {
            crop: "গম",
            name: "গমের জাব পোকা",
            symptomsBn: "পাতায় সবুজ ছোট পোকা, পাতা কুঁকড়ে যাওয়া, গাছের বৃদ্ধি কমে যাওয়া",
            control: "সাবান পানি ছিটানো, উপকারী পোকা সংরক্ষণ, প্রয়োজনে জৈব কীটনাশক ব্যবহার"
        }
    ];
}

function getDefaultPlannerData() {
    return [
        { month: 1, task: "ধান", actionType: "বীজতলা প্রস্তুতি", details: "বোরো ধানের বীজতলা প্রস্তুত করুন। ভালো বীজ নির্বাচন করে শোধন করুন।" },
        { month: 2, task: "ধান", actionType: "রোপণ", details: "২৫-৩০ দিন বয়সের চারা রোপণ করুন। সারি থেকে সারি ২০ সেমি দূরত্ব রাখুন।" },
        { month: 3, task: "গম", actionType: "ফসল সংগ্রহ", details: "গম পাকলে দ্রুত সংগ্রহ করুন। দেরি করলে দানা ঝরে যেতে পারে।" },
        { month: 11, task: "গম", actionType: "বপন", details: "নভেম্বর মাসের মাঝামাঝি গম বপন করুন। সারিতে বপন করলে ভালো ফলন পাওয়া যায়।" }
    ];
}

// =========================
// 🚀 INITIALIZE
// =========================
document.addEventListener("DOMContentLoaded", () => {
    setupMobileMenu();
    
    if (document.getElementById("crop-select") || document.getElementById('cropsGrid')) {
        loadCropDropdown();
        setupFilters();
    }
    if (document.getElementById("fertilizer-select") || document.getElementById('fertilizerForm')) {
        loadFertilizerDropdown();
        loadFertilizerCalculator();
    }
    if (document.getElementById("market-table-body") || document.getElementById('marketGrid')) {
        loadMarketTable();
        setupMarketFilters();
        loadWeather('Dhaka');
    }
    if (document.getElementById("planner-tasks") || document.getElementById('plannerContent')) {
        loadPlannerTasks();
        setupMonthSelector();
    }
    if (document.getElementById("pests-table-body")) {
        loadPestsTable();
    }
    if (document.getElementById('loginSection') || document.getElementById('adminDashboard')) {
        checkAdminLogin();
        setupAdminPanel();
    }
    loadStatistics();
});
