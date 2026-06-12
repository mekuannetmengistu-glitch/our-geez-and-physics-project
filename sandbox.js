/**
 * Interactive Physics Sandbox - Multi-Module Shared Engine
 */

document.addEventListener("DOMContentLoaded", () => {
    // Detect which simulation canvas is loaded and activate its specific engine
    if (document.getElementById("pendulumCanvas")) startPendulum();
    if (document.getElementById("circuitCanvas")) startCircuit();
    if (document.getElementById("waveCanvas")) startWave();
    if (document.getElementById("magneticCanvas")) startMagnetic();
});

// Canvas Auto HD Scale Utility
function buildCanvas(id) {
    const canvas = document.getElementById(id);
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = 320 * dpr;
    ctx.scale(dpr, dpr);
    
    return { canvas, ctx, w: rect.width, h: 320, dpr };
}

// ------------------------------------------
// 1. PENDULUM CORE ENGINE (Fixed Calculus Dt)
// ------------------------------------------
function startPendulum() {
    const sys = buildCanvas("pendulumCanvas");
    let angle = Math.PI / 3; // Start angle (60 degrees)
    let angularVel = 0.0;
    let isRunning = true;
    let lastTime = performance.now();

    const toggle = document.getElementById('btnTogglePendulum');
    toggle.addEventListener('click', () => {
        isRunning = !isRunning;
        toggle.innerText = isRunning ? "State: Running" : "State: Stopped";
        toggle.className = isRunning ? "btn-toggle" : "btn-toggle stopped";
    });

    function loop() {
        const now = performance.now();
        let dt = (now - lastTime) / 1000;
        lastTime = now;
        if (dt > 0.1) dt = 0.1; // Cap time drops

        const L = parseFloat(document.getElementById('penLength').value);
        const M = parseFloat(document.getElementById('penMass').value);
        const g = parseFloat(document.getElementById('penGravity').value);
        const damping = parseFloat(document.getElementById('penDamping').value);

        document.getElementById('penLengthVal').innerText = L;
        document.getElementById('penMassVal').innerText = M;
        document.getElementById('penGravityVal').innerText = g;
        document.getElementById('penDampingVal').innerText = damping;

        if (isRunning) {
            // Real Physics Formula: Torque Alpha = -(g / L) * sin(theta)
            let angularAcc = -(g / (L / 40)) * Math.sin(angle);
            angularVel += angularAcc * dt;
            angularVel *= (1 - damping); // Apply friction
            angle += angularVel * dt;
        }

        sys.ctx.clearRect(0, 0, sys.w, sys.h);
        const ox = sys.w / 2, oy = 30;
        const bx = ox + L * Math.sin(angle);
        const by = oy + L * Math.cos(angle);

        // Stand base
        sys.ctx.fillStyle = '#475569';
        sys.ctx.fillRect(ox - 25, oy - 8, 50, 8);
        sys.ctx.fillStyle = '#94a3b8';
        sys.ctx.beginPath(); sys.ctx.arc(ox, oy, 5, 0, Math.PI*2); sys.ctx.fill();

        // String
        sys.ctx.strokeStyle = '#64748b';
        sys.ctx.lineWidth = Math.max(1.5, M / 8);
        sys.ctx.beginPath(); sys.ctx.moveTo(ox, oy); sys.ctx.lineTo(bx, by); sys.ctx.stroke();

        // Bob
        sys.ctx.fillStyle = '#c084fc';
        sys.ctx.beginPath(); sys.ctx.arc(bx, by, M + 4, 0, Math.PI*2); sys.ctx.fill();
        sys.ctx.strokeStyle = '#fff'; sys.ctx.lineWidth = 1.8; sys.ctx.stroke();

        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}


// ------------------------------------------
// 2. DC CIRCUIT SIMULATOR ENGINE (WITH COMPONENTS)
// ------------------------------------------
function startCircuit() {
    // Fallback if buildCanvas helper isn't custom-scoped elsewhere
    const sys = typeof buildCanvas === "function" ? buildCanvas("circuitCanvas") : (() => {
        const c = document.getElementById("circuitCanvas");
        if(c.width === 300 || c.width === 150) { c.width = 500; c.height = 250; }
        return { canvas: c, ctx: c.getContext("2d"), w: c.width, h: c.height };
    })();

    let type = 'series';
    let isOpen = false;
    let flowOffset = 0;

    document.getElementById('btnSeries').addEventListener('click', (e) => { type = 'series'; act(e.target); });
    document.getElementById('btnParallel').addEventListener('click', (e) => { type = 'parallel'; act(e.target); });
    
    const sw = document.getElementById('btnToggleSwitch');
    sw.addEventListener('click', () => {
        isOpen = !isOpen;
        sw.innerText = isOpen ? "Switch: Open" : "Switch: Closed";
        sw.style.backgroundColor = isOpen ? "#4b5563" : "#d97706";
    });

    function act(b) {
        b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
    }

    function drawDot(x, y, bad) {
        sys.ctx.fillStyle = bad ? '#ef4444' : '#4ade80';
        sys.ctx.beginPath(); sys.ctx.arc(x, y, 3.5, 0, Math.PI*2); sys.ctx.fill();
    }

    // --- Component Drawing Helpers ---
    function drawBattery(x, y, label) {
        sys.ctx.save();
        sys.ctx.fillStyle = "#1e293b";
        sys.ctx.fillRect(x - 25, y - 20, 50, 40);
        
        sys.ctx.strokeStyle = "#38bdf8"; 
        sys.ctx.lineWidth = 3;
        sys.ctx.beginPath();
        sys.ctx.moveTo(x - 8, y - 12); sys.ctx.lineTo(x - 8, y + 12); // (+)
        sys.ctx.moveTo(x - 2, y - 6);  sys.ctx.lineTo(x - 2, y + 6);  // (-)
        sys.ctx.moveTo(x + 4, y - 12); sys.ctx.lineTo(x + 4, y + 12); // (+)
        sys.ctx.moveTo(x + 10, y - 6);  sys.ctx.lineTo(x + 10, y + 6);  // (-)
        sys.ctx.stroke();

        sys.ctx.fillStyle = "#38bdf8";
        sys.ctx.font = "bold 13px sans-serif";
        sys.ctx.fillText("+", x - 22, y + 4);  
        sys.ctx.fillText("-", x + 16, y + 4);  

        sys.ctx.fillStyle = "#f8fafc";
        sys.ctx.font = "10px sans-serif";
        sys.ctx.fillText(label, x - 12, y + 27);
        sys.ctx.restore();
    }

    function drawResistor(x, y, isVertical, label) {
        sys.ctx.save();
        sys.ctx.translate(x, y);
        if (isVertical) sys.ctx.rotate(Math.PI / 2);
        
        sys.ctx.fillStyle = "#1e293b";
        sys.ctx.fillRect(-20, -10, 40, 20);
        
        sys.ctx.strokeStyle = "#f59e0b";
        sys.ctx.lineWidth = 2;
        sys.ctx.beginPath();
        sys.ctx.moveTo(-20, 0);
        sys.ctx.lineTo(-15, -8);   sys.ctx.lineTo(-5, 8);
        sys.ctx.lineTo(5, -8);     sys.ctx.lineTo(15, 8);
        sys.ctx.lineTo(20, 0);
        sys.ctx.stroke();

        sys.ctx.fillStyle = "#f8fafc";
        sys.ctx.font = "10px sans-serif";
        if (isVertical) {
            sys.ctx.rotate(-Math.PI / 2);
            sys.ctx.fillText(label, 15, 4);
        } else {
            sys.ctx.fillText(label, -12, -14);
        }
        sys.ctx.restore();
    }

    function drawSwitch(x, y, open) {
        sys.ctx.save();
        sys.ctx.fillStyle = "#1e293b";
        sys.ctx.fillRect(x - 20, y - 15, 40, 30);
        sys.ctx.strokeStyle = "#e2e8f0";
        sys.ctx.fillStyle = "#e2e8f0";
        sys.ctx.lineWidth = 2;
        sys.ctx.beginPath(); sys.ctx.arc(x - 12, y, 3, 0, Math.PI*2); sys.ctx.fill();
        sys.ctx.beginPath(); sys.ctx.arc(x + 12, y, 3, 0, Math.PI*2); sys.ctx.fill();
        sys.ctx.beginPath();
        sys.ctx.moveTo(x - 12, y);
        if (open) sys.ctx.lineTo(x + 8, y - 15);
        else sys.ctx.lineTo(x + 12, y);
        sys.ctx.stroke();
        sys.ctx.restore();
    }

    function loop() {
        const V = parseFloat(document.getElementById('cirVoltage').value);
        const r1 = parseFloat(document.getElementById('cirR1').value);
        const r2 = parseFloat(document.getElementById('cirR2').value);

        document.getElementById('cirVoltageVal').innerText = V+"V";
        document.getElementById('cirR1Val').innerText = r1+"Ω";
        document.getElementById('cirR2Val').innerText = r2+"Ω";

        let amps = isOpen ? 0 : (type === 'series' ? V / (r1 + r2) : (V / r1) + (V / r2));
        const over = amps > 1.0;
        document.getElementById('circuitWarning').style.display = over ? 'block' : 'none';
        
        if (!isOpen) {
            flowOffset += (amps * 4); // የፍሰት መጠን መጨመሪያ
        }

        sys.ctx.clearRect(0, 0, sys.w, sys.h);
        const x1 = 60, x2 = sys.w - 60, y1 = 60, y2 = sys.h - 60;
        const xm = (x1 + x2) / 2;
        
        sys.ctx.strokeStyle = over ? '#ef4444' : '#475569';
        sys.ctx.lineWidth = 2;

        // --- Render Wire Networks & Electrons ---
        if (type === 'series') {
            sys.ctx.strokeRect(x1, y1, x2-x1, y2-y1);
            
            if (!isOpen) {
                let wLeg = x2 - x1; 
                let hLeg = y2 - y1; 
                let total = 2 * (wLeg + hLeg); 
                
                for (let i = 0; i < 20; i++) {
                    // እዚህ ጋር ፍጹም በሆነ ሁኔታ ወደ ቀኝ (ከነጋቲቭ ወደ ፖዘቲቭ) እንዲፈስ በፕላስ (+) ተሰልቷል
                    let p = (i * (total / 20) + flowOffset) % total;
                    if (p < 0) p += total;
                    
                    let cx, cy;
                    // ከታች መሃል (ከኔጋቲቭ -) ተነስቶ በሰዓት ተቃራኒ አቅጣጫ የሚሄድ ትክክለኛ ስሌት
                    if (p < wLeg / 2) { 
                        // ከታች መሃል ወደ ቀኝ ታች ማዕዘን
                        cx = xm + p; cy = y2; 
                    } else if (p < (wLeg / 2) + hLeg) { 
                        // ከቀኝ ታች ማዕዘን ወደ ቀኝ ላይ ማዕዘን (በ R2 በኩል ወደ ላይ)
                        cx = x2; cy = y2 - (p - wLeg / 2); 
                    } else if (p < (wLeg / 2) + hLeg + wLeg) { 
                        // ከቀኝ ላይ ማዕዘን ወደ ግራ ላይ ማዕዘን (በ R1 በኩል ወደ ግራ)
                        cx = x2 - (p - (wLeg / 2) - hLeg); cy = y1; 
                    } else if (p < (wLeg / 2) + 2 * hLeg + wLeg) { 
                        // ከግራ ላይ ማዕዘን ወደ ግራ ታች ማዕዘን (በስዊች በኩል ወደ ታች)
                        cx = x1; cy = y1 + (p - (wLeg / 2) - hLeg - wLeg); 
                    } else { 
                        // ከግራ ታች ማዕዘን ወደ ታች መሃል (ወደ ፖዘቲቭ + መግቢያ)
                        cx = x1 + (p - (wLeg / 2) - 2 * hLeg - wLeg); cy = y2; 
                    }
                    
                    drawDot(cx, cy, over);
                }
            }
            
            drawBattery(xm, y2, `${V}V`);
            drawSwitch(x1, (y1 + y2) / 2, isOpen);
            drawResistor(xm, y1, false, `R1: ${r1}Ω`);
            drawResistor(x2, (y1 + y2) / 2, true, `R2: ${r2}Ω`);

        } else {
            // Parallel Structural Lines
            sys.ctx.beginPath(); 
            sys.ctx.rect(x1, y1, xm-x1, y2-y1); 
            sys.ctx.rect(xm, y1, x2-xm, y2-y1); 
            sys.ctx.stroke();
            
            if (!isOpen) {
                const i1 = V / r1;
                const i2 = V / r2;
                
                // 1. የግራ ዋና መስመር (ከላይ ፖዘቲቭ ወደ ታች ኔጋቲቭ)
                let totalLeft = (xm - x1) + (y2 - y1);
                for (let i = 0; i < 8; i++) {
                    let p = (i * 25 + flowOffset) % totalLeft;
                    if (p < 0) p += totalLeft;
                    let cx, cy;
                    if (p < (y2 - y1)) {
                        cx = x1; cy = y1 + p; 
                    } else {
                        cx = x1 + (p - (y2 - y1)); cy = y2; 
                    }
                    drawDot(cx, cy, over);
                }

                // 2. ከላይኛው መስመር ወደ ግራ መግቢያ
                for (let i = 0; i < 3; i++) {
                    let p = (i * 25 + flowOffset) % (xm - x1);
                    if (p < 0) p += (xm - x1);
                    drawDot(xm - p, y1, over); 
                }

                // 3. ለመካከለኛው ቅርንጫፍ (R1 Branch)
                let offsetR1 = flowOffset * (i1 / amps);
                let height = y2 - y1;
                for (let i = 0; i < 5; i++) {
                    let p = (i * 25 + offsetR1) % height;
                    if (p < 0) p += height;
                    drawDot(xm, y2 - p, over);
                }

                // 4. ለቀኝ ቅርንጫፍ (R2 Branch)
                let offsetR2 = flowOffset * (i2 / amps);
                let totalRight = (x2 - xm) * 2 + (y2 - y1);
                for (let i = 0; i < 10; i++) {
                    let p = (i * 25 + offsetR2) % totalRight;
                    if (p < 0) p += totalRight;
                    let cx, cy;
                    if (p < (x2 - xm)) {
                        cx = xm + p; cy = y2; 
                    } else if (p < (x2 - xm) + (y2 - y1)) {
                        cx = x2; cy = y2 - (p - (x2 - xm)); 
                    } else {
                        cx = x2 - (p - (x2 - xm) - (y2 - y1)); cy = y1; 
                    }
                    drawDot(cx, cy, over);
                }
            }
            
            drawBattery(x1, (y1 + y2) / 2, `${V}V`);
            drawSwitch(xm - 35, y1, isOpen); 
            drawResistor(xm, (y1 + y2) / 2, true, `R1: ${r1}Ω`);
            drawResistor(x2, (y1 + y2) / 2, true, `R2: ${r2}Ω`);
        }

        sys.ctx.fillStyle = over ? '#f87171' : '#4ade80';
        sys.ctx.font = 'bold 14px monospace';
        sys.ctx.fillText(`Ammeter Load: ${amps.toFixed(2)} A`, x1, y1 - 25);

        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}


// ------------------------------------------
// 3. WAVE MECHANICS ENGINE
// ------------------------------------------
function startWave() {
    const sys = buildCanvas("waveCanvas");
    let time = 0;
    let mode = 'sine';

    document.getElementById('btnSine').addEventListener('click', (e) => { mode = 'sine'; toggle(e.target); });
    
    function toggle(b) {
        b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
    }

    function loop() {
        const amp = parseFloat(document.getElementById('waveAmp').value);
        const freq = parseFloat(document.getElementById('waveFreq').value);
        const waveLen = parseFloat(document.getElementById('waveLen').value);

        document.getElementById('waveAmpVal').innerText = amp;
        document.getElementById('waveFreqVal').innerText = freq;
        document.getElementById('waveLenVal').innerText = waveLen;

        sys.ctx.clearRect(0, 0, sys.w, sys.h);
        sys.ctx.strokeStyle = '#273549'; sys.ctx.beginPath(); sys.ctx.moveTo(0, sys.h/2); sys.ctx.lineTo(sys.w, sys.h/2); sys.ctx.stroke();
        
        sys.ctx.strokeStyle = '#38bdf8'; sys.ctx.lineWidth = 2.5; sys.ctx.beginPath();
        for (let x = 0; x < sys.w; x++) {
            let angle = (2 * Math.PI * x) / waveLen - (freq * time * 0.08);
            let y = mode === 'sine' ? Math.sin(angle) * amp : Math.sign(Math.sin(angle)) * amp;
            if (x === 0) sys.ctx.moveTo(x, sys.h/2 + y);
            else sys.ctx.lineTo(x, sys.h/2 + y);
        }
        sys.ctx.stroke();
        time += 0.5;
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}

// ------------------------------------------
// 4. MAGNETIC FIELD VECTOR LINES ENGINE
// ------------------------------------------
function startMagnetic() {
    const sys = buildCanvas("magneticCanvas");
    let mode = 'bar'; // 'bar', 'repel', 'attract'
    let magA = { x: 140, y: 160, w: 110, h: 36 };
    let magB = { x: 370, y: 160, w: 110, h: 36 };
    let drag = false, target = null;

    // Event Listeners ለሁነታዎች (Modes)
    document.getElementById('btnBar').addEventListener('click', (e) => { mode = 'bar'; toggle(e.target); });
    document.getElementById('btnRepel').addEventListener('click', (e) => { mode = 'repel'; toggle(e.target); });
    document.getElementById('btnAttract').addEventListener('click', (e) => { mode = 'attract'; toggle(e.target); });
    
    function toggle(b){ 
        b.parentElement.querySelectorAll('button').forEach(x => x.classList.remove('active')); 
        b.classList.add('active'); 
    }

    // የማግኔት መጎተት (Drag and Drop) መቆጣጠሪያ
    sys.canvas.addEventListener('mousedown', (e) => {
        const rect = sys.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        if (Math.abs(mx - magA.x) < 55 && Math.abs(my - magA.y) < 18) { drag = true; target = magA; }
        else if (mode !== 'bar' && Math.abs(mx - magB.x) < 55 && Math.abs(my - magB.y) < 18) { drag = true; target = magB; }
    });

    window.addEventListener('mousemove', (e) => {
        if (!drag || !target) return;
        const rect = sys.canvas.getBoundingClientRect();
        target.x = e.clientX - rect.left; 
        target.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseup', () => { drag = false; target = null; });

    // መደበኛ ማግኔት መሳያ (በግራ N ፣ በቀኝ S)
    function drawBlock(m) {
        sys.ctx.save(); 
        sys.ctx.translate(m.x, m.y);
        sys.ctx.fillStyle = '#ef4444'; sys.ctx.fillRect(-m.w/2, -m.h/2, m.w/2, m.h); // N (ቀይ)
        sys.ctx.fillStyle = '#3b82f6'; sys.ctx.fillRect(0, -m.h/2, m.w/2, m.h);  // S (ሰማያዊ)
        sys.ctx.fillStyle = '#fff'; sys.ctx.font = 'bold 12px sans-serif'; 
        sys.ctx.textAlign = 'center'; sys.ctx.textBaseline = 'middle';
        sys.ctx.fillText('N', -m.w/4, 0); sys.ctx.fillText('S', m.w/4, 0);
        sys.ctx.strokeStyle = '#fff'; sys.ctx.strokeRect(-m.w/2, -m.h/2, m.w, m.h);
        sys.ctx.restore();
    }

    function loop() {
        const power = parseFloat(document.getElementById('magStrength').value);
        document.getElementById('magStrengthVal').innerText = power;

        sys.ctx.clearRect(0, 0, sys.w, sys.h);
        let poles = [];

        // 1. የፊዚክስ መስተጋብር (የመሳሳብ እና የመገፋፋት ህግ)
        if (mode !== 'bar' && !drag) {
            let dx = magB.x - magA.x;
            let dy = magB.y - magA.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) distance = 120; 
            let force = (power * 25) / (distance * distance); // የኃይል መጠን

            if (mode === 'repel') {
                // ተመሳሳይ ፖሎች (N-N) ስለሚጋጠሙ ይገፋፋሉ
                magA.x -= (dx / distance) * force;
                magA.y -= (dy / distance) * force;
                magB.x += (dx / distance) * force;
                magB.y += (dy / distance) * force;
            } else if (mode === 'attract' && distance > 115) {
                // ተቃራኒ ፖሎች (S-N) ስለሚጋጠሙ ይሳሳባሉ
                magA.x += (dx / distance) * force;
                magA.y += (dy / distance) * force;
                magB.x -= (dx / distance) * force;
                magB.y -= (dy / distance) * force;
            }
        }

        // 2. የፖሎች አቀማመጥ እና የማግኔት አቅጣጫ ማስተካከያ
        if (mode === 'bar') {
            poles.push({ x: magA.x - 27, y: magA.y, type: 'N' }); 
            poles.push({ x: magA.x + 27, y: magA.y, type: 'S' });
        } else if (mode === 'repel') {
            // ማግኔት A: በግራ S ፣ በቀኝ N
            poles.push({ x: magA.x - 27, y: magA.y, type: 'S' }); 
            poles.push({ x: magA.x + 27, y: magA.y, type: 'N' });
            // ማግኔት B: በግራ N ፣ በቀኝ S (N እና N ተጋጠሙ!)
            poles.push({ x: magB.x - 27, y: magB.y, type: 'N' }); 
            poles.push({ x: magB.x + 27, y: magB.y, type: 'S' });
        } else if (mode === 'attract') {
            // ማግኔት A: በግራ N ፣ በቀኝ S
            poles.push({ x: magA.x - 27, y: magA.y, type: 'N' }); 
            poles.push({ x: magA.x + 27, y: magA.y, type: 'S' });
            // ማግኔት B: በግራ N ፣ በቀኝ S (S እና N ተጋጠሙ!)
            poles.push({ x: magB.x - 27, y: magB.y, type: 'N' }); 
            poles.push({ x: magB.x + 27, y: magB.y, type: 'S' });
        }

        // 3. የማግኔቲክ መስመር (Vector Lines) መሳያ
        sys.ctx.strokeStyle = 'rgba(248, 113, 113, 0.4)'; 
        sys.ctx.lineWidth = 1.2;
        
        poles.forEach(p => {
            if (p.type !== 'N') return; 
            for (let a = 0; a < Math.PI * 2; a += Math.PI / 12) {
                let cx = p.x + 5 * Math.cos(a), cy = p.y + 5 * Math.sin(a);
                sys.ctx.beginPath(); 
                sys.ctx.moveTo(cx, cy);
                let steps = 0;
                
                while (steps < 150) {
                    let fx = 0, fy = 0;
                    poles.forEach(op => {
                        let dx = cx - op.x, dy = cy - op.y;
                        let dsq = dx*dx + dy*dy + 100, d = Math.sqrt(dsq);
                        let f = (power * 25) / dsq;
                        if (op.type === 'N') { fx += (dx/d)*f; fy += (dy/d)*f; }
                        else { fx -= (dx/d)*f; fy -= (dy/d)*f; }
                    });
                    let fMag = Math.sqrt(fx*fx + fy*fy);
                    if (fMag === 0) break;
                    cx += (fx / fMag) * 4; 
                    cy += (fy / fMag) * 4;
                    sys.ctx.lineTo(cx, cy);
                    if (cx < 0 || cx > sys.w || cy < 0 || cy > sys.h) break;
                    steps++;
                }
                sys.ctx.stroke();
            }
        });

        // 4. ብሎኮቹን በስክሪኑ ላይ በትክክለኛው ዋልታ መሳል
        if (mode === 'repel') {
            // ማግኔት A የተገላቢጦሽ ነው (በግራ S ፣ በቀኝ N)
            sys.ctx.save(); sys.ctx.translate(magA.x, magA.y);
            sys.ctx.fillStyle = '#3b82f6'; sys.ctx.fillRect(-55, -18, 55, 36); // S
            sys.ctx.fillStyle = '#ef4444'; sys.ctx.fillRect(0, -18, 55, 36);  // N
            sys.ctx.fillStyle = '#fff'; sys.ctx.font = 'bold 12px sans-serif'; sys.ctx.textAlign = 'center'; sys.ctx.textBaseline = 'middle';
            sys.ctx.fillText('S', -27, 0); sys.ctx.fillText('N', 27, 0);
            sys.ctx.strokeStyle = '#fff'; sys.ctx.strokeRect(-55, -18, 110, 36);
            sys.ctx.restore();

            // ማግኔት B መደበኛ ነው (በግራ N ፣ በቀኝ S)
            drawBlock(magB); 
        } else {
            drawBlock(magA);
            if (mode !== 'bar') drawBlock(magB);
        }
        
        requestAnimationFrame(loop);
    }

    // የሉፕ መጀመርያ ጥሪ (ከፈንክሽኑ ሳይወጣ)
    requestAnimationFrame(loop);
}
