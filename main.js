// ==========================================
// 1. CALCULATORS (Short & Straightforward)
// ==========================================

function runForce() {
    let m = document.getElementById("fMass").value;
    let a = document.getElementById("fAcc").value;
    document.getElementById("fOut").innerHTML = "Force = " + (m * a) + " N";
}

function runSpeed() {
    let d = document.getElementById("sDist").value;
    let t = document.getElementById("sTime").value;
    document.getElementById("sOut").innerHTML = "Speed = " + (d / t) + " m/s";
}

function runDensity() {
    let m = document.getElementById("dMass").value;
    let v = document.getElementById("dVol").value;
    document.getElementById("dOut").innerHTML = "Density = " + (m / v) + " kg/m³";
}

function runEnergy() {
    let m = document.getElementById("eMass").value;
    let v = document.getElementById("eVel").value;
    document.getElementById("eOut").innerHTML = "Energy = " + (0.5 * m * v * v) + " J";
}

function runOhm() {
    let v = document.getElementById("oVolt").value;
    let r = document.getElementById("oRes").value;
    document.getElementById("oOut").innerHTML = "Current = " + (v / r) + " A";
}

// ==========================================
// 2. LABS (Basic Styling Toggles)
// ==========================================

function playFreeFall() {
    let ball = document.getElementById("dropBallObj");
    ball.style.transition = "1s ease-in"; 
    ball.style.top = "130px"; 
    
    setTimeout(function() {
        ball.style.transition = "0s";
        ball.style.top = "10px";
    }, 1200);
}

function playProjectile() {
    let ball = document.getElementById("cannonBallObj");
    let x = 10;
    let y = 10;
    let step = 0;

    let timer = setInterval(function() {
        step = step + 1;
        x = x + 5; 
        
        if (step <= 25) {
            y = y + 5; 
        } else {
            y = y - 5; 
        }

        ball.style.left = x + "px";
        ball.style.bottom = y + "px";

        if (x >= 250 || y <= 0) {
            clearInterval(timer);
            ball.style.left = "10px";
            ball.style.bottom = "10px";
        }
    }, 20);
}

let swingState = 0;
function playPendulum() {
    let string = document.getElementById("stringLineObj");
    
    setInterval(function() {
        if (swingState == 0) {
            string.style.transform = "rotate(30deg)";
            swingState = 1;
        } else {
            string.style.transform = "rotate(-30deg)";
            swingState = 0;
        }
    }, 500);
}

function playSpringStretch() {
    let weight = document.getElementById("massInput").value;
    document.getElementById("coilObj").style.height = (50 + weight * 10) + "px";
}

function toggleWaveBeam() {
    let wave = document.getElementById("waveBeamObj");
    
    if (wave.style.display == "block") {
        wave.style.display = "none";
    } else {
        wave.style.display = "block";
    }
}