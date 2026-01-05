document.addEventListener('DOMContentLoaded', () => {
    // Initializing Lucide icons (redundancy for safety)
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Mock Data for Fields
    const fields = [
        {
            id: 1,
            name: "North Vineyard",
            moisture: 72,
            temp: 24,
            status: "Optimal",
            npk: { n: 85, p: 92, k: 78 },
            ph: 6.8
        },
        {
            id: 2,
            name: "East Orchard",
            moisture: 45,
            temp: 28,
            status: "Warning",
            npk: { n: 40, p: 55, k: 62 },
            ph: 5.4
        },
        {
            id: 3,
            name: "Central Valley",
            moisture: 88,
            temp: 21,
            status: "Optimal",
            npk: { n: 90, p: 88, k: 95 },
            ph: 7.2
        },
        {
            id: 4,
            name: "West Pasture",
            moisture: 65,
            temp: 25,
            status: "Optimal",
            npk: { n: 75, p: 70, k: 82 },
            ph: 6.5
        }
    ];

    // Render Field Cards
    const fieldContainer = document.getElementById('field-container');
    
    function renderFields() {
        fieldContainer.innerHTML = '';
        fields.forEach(field => {
            const statusColor = field.status === 'Optimal' ? 'var(--safe)' : 'var(--warning)';
            const phGlow = field.ph < 6 ? 'rgba(239, 68, 68, 0.2)' : field.ph > 7.5 ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)';
            
            const card = document.createElement('div');
            card.className = 'glass-panel field-card';
            card.innerHTML = `
                <div class="field-header" style="margin-bottom: 1.5rem;">
                    <div>
                        <h4 style="font-size: 1rem; font-weight: 600;">${field.name}</h4>
                        <p style="font-size: 0.75rem; color: var(--text-dim);">ID: AW-${1000 + field.id}</p>
                    </div>
                    <span style="font-size: 0.7rem; font-weight: 700; background: ${statusColor}22; color: ${statusColor}; padding: 0.25rem 0.6rem; border-radius: 20px; border: 1px solid ${statusColor}44; align-self: flex-start;">
                        ${field.status.toUpperCase()}
                    </span>
                </div>

                <div class="field-stats" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem;">
                    <!-- Moisture Wave Widget -->
                    <div style="background: rgba(0,212,255,0.05); padding: 1rem; border-radius: 16px; position: relative; overflow: hidden; border: 1px solid rgba(0,212,255,0.1);">
                        <div class="wave-container" style="position: absolute; bottom: 0; left: 0; width: 100%; height: ${field.moisture}%; background: linear-gradient(0deg, rgba(0,212,255,0.2) 0%, rgba(0,212,255,0.05) 100%); transition: height 1s ease;">
                            <div class="wave" style="position: absolute; top: 0; left: 0; width: 200%; height: 20px; background: url('https://raw.githubusercontent.com/Anmol-Baranwal/Cool-Backgrounds-and-Patterns/main/Waves/wave.svg'); background-repeat: repeat-x; opacity: 0.3; animation: wave-move 4s linear infinite;"></div>
                        </div>
                        <div style="position: relative; z-index: 1;">
                            <p style="font-size: 0.75rem; color: var(--text-dim);">Moisture</p>
                            <p style="font-size: 1.25rem; font-weight: 700;">${field.moisture}%</p>
                        </div>
                    </div>

                    <!-- Temp Ring Widget -->
                    <div style="background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 16px; display: flex; flex-direction: column; justify-content: center; position: relative;">
                        <p style="font-size: 0.75rem; color: var(--text-dim);">Temperature</p>
                        <p style="font-size: 1.25rem; font-weight: 700;">${field.temp}°C</p>
                        <div style="position: absolute; right: 1rem; width: 32px; height: 32px; border: 2px solid var(--panel-border); border-radius: 50%;">
                            <div style="position: absolute; width: 100%; height: 100%; border: 2px solid #fbbf24; border-radius: 50%; clip-path: inset(0 0 0 50%); transform: rotate(${field.temp * 5}deg);"></div>
                        </div>
                    </div>
                </div>

                <!-- Nutrient & pH Matrix -->
                <div style="display: flex; justify-content: space-between; align-items: flex-end;">
                    <div class="nutrient-matrix" style="flex: 1;">
                        <div style="display: flex; gap: 4px; margin-bottom: 2px;">
                            <div style="flex: 1; height: 4px; background: var(--panel-border); border-radius: 2px;"><div style="width: ${field.npk.n}%; height: 100%; background: #22c55e; border-radius: 2px;"></div></div>
                            <div style="flex: 1; height: 4px; background: var(--panel-border); border-radius: 2px;"><div style="width: ${field.npk.p}%; height: 100%; background: #3b82f6; border-radius: 2px;"></div></div>
                            <div style="flex: 1; height: 4px; background: var(--panel-border); border-radius: 2px;"><div style="width: ${field.npk.k}%; height: 100%; background: #a855f7; border-radius: 2px;"></div></div>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.6rem; color: var(--text-dim);">
                            <span>N</span><span>P</span><span>K</span>
                        </div>
                    </div>
                    <div class="ph-aura" style="width: 40px; text-align: right;">
                        <p style="font-size: 0.6rem; color: var(--text-dim); margin-bottom: -2px;">pH Level</p>
                        <span style="font-size: 0.9rem; font-weight: 700; text-shadow: 0 0 10px ${phGlow};">${field.ph}</span>
                    </div>
                </div>
            `;
            fieldContainer.appendChild(card);
        });
    }

    // Add required styles for waves dynamically
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes wave-move {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .loading-skeleton {
            background: linear-gradient(90deg, var(--panel-bg) 25%, rgba(255,255,255,0.05) 50%, var(--panel-bg) 75%);
            background-size: 200% 100%;
            animation: skeleton-load 1.5s infinite;
        }
        @keyframes skeleton-load {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    // Initial Render
    renderFields();

    // Simulate real-time updates
    setInterval(() => {
        fields.forEach(field => {
            // Randomly fluctuate values
            field.moisture += (Math.random() - 0.5) * 2;
            field.moisture = Math.max(30, Math.min(95, field.moisture)).toFixed(1);
            
            field.temp += (Math.random() - 0.5) * 0.5;
            field.temp = field.temp.toFixed(1);
        });
        
        // Update stats cards
        const waterUsed = document.getElementById('stat-water-used');
        if (waterUsed) {
            let currentVal = parseFloat(waterUsed.innerText.replace(',', ''));
            currentVal += Math.random() * 0.5;
            waterUsed.innerText = currentVal.toLocaleString(undefined, {minimumFractionDigits: 1}) + 'k L';
        }
        
        // Re-render (could be optimized with targeted DOM updates but good for MVP)
        // renderFields(); // Disabled for now to prevent animation restart, we should target specific elements
        updateLiveValues();
    }, 3000);

    function updateLiveValues() {
        const fieldCards = document.querySelectorAll('.field-card');
        fieldCards.forEach((card, index) => {
            const field = fields[index];
            const moistureLabel = card.querySelector('.field-stats p:nth-child(2)');
            const moistureWave = card.querySelector('.wave-container');
            const tempLabel = card.querySelectorAll('.field-stats div:nth-child(2) p')[1];
            
            if (moistureLabel) moistureLabel.innerText = `${field.moisture}%`;
            if (moistureWave) moistureWave.style.height = `${field.moisture}%`;
            if (tempLabel) tempLabel.innerText = `${field.temp}°C`;
        });
    }
});
