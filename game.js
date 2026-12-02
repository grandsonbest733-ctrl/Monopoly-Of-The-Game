// ==========================================
// 1. GAME STATE & DATA MODELS
// ==========================================
// 1 square mile = 1000 x 1000 world units (1000 units = 1 mile)
const WORLD_SIZE = 1000;
const UNITS_PER_MILE = 1000;

const characters = [
    {
        id: 0, name: "Raymond", color: 0xe53935,
        cash: 1000000, gas: 5.0, alive: true, fedThisTurn: false,
        inCar: false, rentedHouseId: null,
        pos: { x: -12, z: 10 }, carPos: { x: -18, z: 14 }, carRot: 0,
        inventory: { gasCan: 0, gatorade: 0, router: 0, painting: 0 },
        gambleCodes: []
    },
    {
        id: 1, name: "Leonard", color: 0x1e88e5,
        cash: 1000000, gas: 5.0, alive: true, fedThisTurn: false,
        inCar: false, rentedHouseId: null,
        pos: { x: -4, z: 10 }, carPos: { x: -10, z: 14 }, carRot: 0,
        inventory: { gasCan: 0, gatorade: 0, router: 0, painting: 0 },
        gambleCodes: []
    },
    {
        id: 2, name: "Howard", color: 0x43a047,
        cash: 1000000, gas: 5.0, alive: true, fedThisTurn: false,
        inCar: false, rentedHouseId: null,
        pos: { x: 4, z: 10 }, carPos: { x: 10, z: 14 }, carRot: 0,
        inventory: { gasCan: 0, gatorade: 0, router: 0, painting: 0 },
        gambleCodes: []
    },
    {
        id: 3, name: "Charlie", color: 0xfdd835,
        cash: 1000000, gas: 5.0, alive: true, fedThisTurn: false,
        inCar: false, rentedHouseId: null,
        pos: { x: 12, z: 10 }, carPos: { x: 18, z: 14 }, carRot: 0,
        inventory: { gasCan: 0, gatorade: 0, router: 0, painting: 0 },
        gambleCodes: []
    }
];

let activeCharId = null;

// Global Town Properties & Inventory
const buildings = [];
let internetTowerOwner = null;

function initTownData() {
    // Major Landmarks
    buildings.push({
        id: "bank", name: "First Town Bank", type: "bank",
        x: 0, z: -60, w: 36, d: 28, h: 22, color: 0xd4af37,
        price: 100000000, owner: null, vehicleOnly: false
    });
    buildings.push({
        id: "tower", name: "Internet Tower", type: "tower",
        x: -75, z: -60, w: 18, d: 18, h: 65, color: 0x00bcd4,
        price: 20000000, owner: null, vehicleOnly: false
    });

    // 5 Restaurants
    const restaurants = [
        { id: "mcd", name: "McDonald's", food: "Big Mac", foodPrice: 10, price: 5000000, x: -130, z: 55, color: 0xffc107 },
        { id: "bk", name: "Burger King", food: "Whopper", foodPrice: 10, price: 5000000, x: -65, z: 55, color: 0xff5722 },
        { id: "wendys", name: "Wendy's", food: "Baconator", foodPrice: 10, price: 5000000, x: 0, z: 55, color: 0xd32f2f },
        { id: "tbell", name: "Taco Bell", food: "Doritos Locos Taco", foodPrice: 10, price: 5000000, x: 65, z: 55, color: 0x7b1fa2 },
        { id: "rrobin", name: "Red Robin", food: "Lobster", foodPrice: 50, price: 10000000, x: 130, z: 55, color: 0xb71c1c }
    ];
    restaurants.forEach(r => {
        buildings.push({
            ...r, type: "restaurant", w: 28, d: 22, h: 12, owner: null, vehicleOnly: false
        });
    });

    // 3 Stores (Vehicle-only barricaded parking lots!)
    buildings.push({
        id: "homedepot", name: "Home Depot", type: "store",
        x: -150, z: -130, w: 42, d: 30, h: 16, color: 0xef6c00,
        price: 250000, owner: null, vehicleOnly: true,
        stock: { gasCan: 10, router: 1 },
        prices: { gasCan: 5, router: 1000 }
    });
    buildings.push({
        id: "7eleven", name: "7-Eleven", type: "store",
        x: 0, z: -140, w: 28, d: 22, h: 11, color: 0x2e7d32,
        price: 100000, owner: null, vehicleOnly: true,
        stock: { gasCan: 3, gatorade: 20 },
        prices: { gasCan: 5, gatorade: 1 }
    });
    buildings.push({
        id: "fleamarket", name: "Flea Market", type: "store",
        x: 150, z: -130, w: 38, d: 28, h: 10, color: 0x8d6e63,
        price: 10000, owner: null, vehicleOnly: true,
        stock: { gasCan: 3, router: 1, painting: 1 },
        prices: { gasCan: 3, router: 20, painting: 5 }
    });

    // 25 Houses arranged in residential neighborhoods (East & West suburbs)
    let houseNum = 1;
    // West Suburb (13 houses)
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 5; col++) {
            if (houseNum > 13) break;
            buildings.push({
                id: `house_${houseNum}`, name: `House #${houseNum}`, type: "house",
                x: -230 - col * 42, z: -90 + row * 65, w: 22, d: 20, h: 11,
                color: 0x78909c, price: 500000, owner: null, rentPrice: 25000, vehicleOnly: false
            });
            houseNum++;
        }
    }
    // East Suburb (12 houses)
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            if (houseNum > 25) break;
            buildings.push({
                id: `house_${houseNum}`, name: `House #${houseNum}`, type: "house",
                x: 230 + col * 42, z: -90 + row * 65, w: 22, d: 20, h: 11,
                color: 0x90a4ae, price: 500000, owner: null, rentPrice: 25000, vehicleOnly: false
            });
            houseNum++;
        }
    }
}

// ==========================================
// 2. THREE.JS 3D WORLD ENGINE
// ==========================================
let scene, camera, renderer;
const playerMeshes = {};
const carMeshes = {};
const barricadeBoxes = [];
let nearbyBuilding = null;

function init3D() {
    initTownData();

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 180, 650);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.5, 1000);

    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("game-canvas"), antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.85);
    hemiLight.position.set(0, 200, 0);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(120, 220, 100);
    scene.add(dirLight);

    // 1 Square Mile Ground
    const groundGeo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE);
    const groundMat = new THREE.MeshLambertMaterial({ color: 0x3b6e3b });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // Main Roads
    createRoad(0, 0, WORLD_SIZE, 26);
    createRoad(0, 0, 26, WORLD_SIZE);
    createRoad(0, -105, 420, 18);
    createRoad(-290, -25, 18, 220);
    createRoad(290, -25, 18, 220);

    buildings.forEach(b => createBuildingMesh(b));
    characters.forEach(c => createCharacterAndCar(c));

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

function createRoad(x, z, w, d) {
    const geo = new THREE.PlaneGeometry(w, d);
    const mat = new THREE.MeshLambertMaterial({ color: 0x2c2c2c });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.05, z);
    scene.add(mesh);
}

function makeTextSprite(text, bgColor = "#111111") {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, 506, 122);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 64);

    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: tex });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(22, 5.5, 1);
    return sprite;
}

function createBuildingMesh(b) {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mat = new THREE.MeshLambertMaterial({ color: b.color });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.x, b.h / 2, b.z);
    scene.add(mesh);

    const doorGeo = new THREE.BoxGeometry(3.2, 5, 0.6);
    const doorMat = new THREE.MeshLambertMaterial({ color: 0x3e2723 });
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(b.x, 2.5, b.z + b.d / 2 + 0.2);
    scene.add(door);

    b.doorPos = { x: b.x, z: b.z + b.d / 2 + 3.5 };

    const sign = makeTextSprite(b.name);
    sign.position.set(b.x, b.h + 5, b.z);
    scene.add(sign);

    if (b.vehicleOnly) {
        const padW = b.w + 18;
        const padD = b.d + 22;
        const zone = {
            minX: b.x - padW / 2,
            maxX: b.x + padW / 2,
            minZ: b.z - padD / 2,
            maxZ: b.z + padD / 2
        };
        barricadeBoxes.push(zone);

        const postMat = new THREE.MeshLambertMaterial({ color: 0xffeb3b });
        const corners = [
            [zone.minX, zone.minZ], [zone.maxX, zone.minZ],
            [zone.minX, zone.maxZ], [zone.maxX, zone.maxZ]
        ];
        corners.forEach(([cx, cz]) => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 4), postMat);
            post.position.set(cx, 2, cz);
            scene.add(post);
        });

        const gateSign = makeTextSprite("🚗 VEHICLES ONLY", "#b71c1c");
        gateSign.scale.set(16, 4, 1);
        gateSign.position.set(b.x, 5, zone.maxZ);
        scene.add(gateSign);
    }
}

function createCharacterAndCar(c) {
    const pGroup = new THREE.Group();
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.1, 3.6, 12),
        new THREE.MeshLambertMaterial({ color: c.color })
    );
    body.position.y = 1.8;
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 12, 12),
        new THREE.MeshLambertMaterial({ color: 0xffccbc })
    );
    head.position.y = 4.3;
    pGroup.add(body, head);

    const tag = makeTextSprite(c.name, "#222");
    tag.scale.set(10, 2.5, 1);
    tag.position.y = 6.2;
    pGroup.add(tag);

    pGroup.position.set(c.pos.x, 0, c.pos.z);
    scene.add(pGroup);
    playerMeshes[c.id] = pGroup;

    const cGroup = new THREE.Group();
    const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 1.8, 8.2),
        new THREE.MeshLambertMaterial({ color: c.color })
    );
    chassis.position.y = 1.3;
    const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 1.4, 4.2),
        new THREE.MeshLambertMaterial({ color: 0x222222 })
    );
    cabin.position.set(0, 2.7, -0.4);
    cGroup.add(chassis, cabin);

    const carTag = makeTextSprite(`${c.name}'s Car`, "#1565c0");
    carTag.scale.set(11, 2.7, 1);
    carTag.position.y = 5;
    cGroup.add(carTag);

    cGroup.position.set(c.carPos.x, 0, c.carPos.z);
    scene.add(cGroup);
    carMeshes[c.id] = cGroup;
}// ==========================================
// 3. TOUCH JOYSTICK & KEYBOARD CONTROLS
// ==========================================
const input = { x: 0, y: 0 };
const keys = {};

window.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === "e") triggerInteract();
    if (e.key.toLowerCase() === "f") toggleVehicle();
});
window.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

function setupTouchJoystick() {
    const zone = document.getElementById("joystick-zone");
    const stick = document.getElementById("joystick-stick");
    let dragging = false;
    const maxDist = 36;

    function handleMove(clientX, clientY) {
        const rect = zone.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        let dx = clientX - centerX;
        let dy = clientY - centerY;
        const dist = Math.hypot(dx, dy);
        if (dist > maxDist) {
            dx = (dx / dist) * maxDist;
            dy = (dy / dist) * maxDist;
        }
        stick.style.transform = `translate(${dx}px, ${dy}px)`;
        input.x = dx / maxDist;
        input.y = dy / maxDist;
    }

    zone.addEventListener("touchstart", e => {
        dragging = true;
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    zone.addEventListener("touchmove", e => {
        if (!dragging) return;
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    const resetStick = () => {
        dragging = false;
        stick.style.transform = `translate(0px, 0px)`;
        input.x = 0;
        input.y = 0;
    };
    zone.addEventListener("touchend", resetStick);
    zone.addEventListener("touchcancel", resetStick);
}

// ==========================================
// 4. MULTIPLAYER PASS & PLAY + TURN SURVIVAL
// ==========================================
function toggleSidebar() {
    const sb = document.getElementById("sidebar");
    sb.classList.toggle("hidden");
    renderSidebar();
}

function renderSidebar() {
    const list = document.getElementById("character-list");
    list.innerHTML = "";
    characters.forEach(c => {
        const div = document.createElement("div");
        div.className = `char-card ${activeCharId === c.id ? "active" : ""} ${!c.alive ? "dead" : ""}`;
        div.innerHTML = `
            <strong>${c.name}</strong> ${activeCharId === c.id ? "(Active)" : ""}<br>
            Cash: $${c.cash.toLocaleString()} | Gas: ${c.gas.toFixed(2)} mi<br>
            Status: ${!c.alive ? "💀 DEAD" : (c.fedThisTurn ? "✅ Fed" : "⚠️ Hungry")}
        `;
        if (c.alive) {
            div.onclick = () => switchCharacter(c.id);
        }
        list.appendChild(div);
    });
}

function switchCharacter(newId) {
    if (activeCharId !== null && activeCharId !== newId) {
        const prev = characters[activeCharId];
        if (prev.alive) {
            if (!prev.fedThisTurn) {
                prev.alive = false;
                playerMeshes[prev.id].visible = false;
                showToast(`💀 ${prev.name} forgot to eat and STARVED TO DEATH!`);
            } else {
                prev.fedThisTurn = false;

                if (prev.rentedHouseId) {
                    const house = buildings.find(b => b.id === prev.rentedHouseId);
                    if (house && house.owner && house.owner !== prev.name) {
                        const landlord = characters.find(ch => ch.name === house.owner);
                        if (landlord && landlord.alive) {
                            const rent = house.rentPrice;
                            prev.cash -= rent;
                            landlord.cash += rent;
                            showToast(`${prev.name} paid $${rent.toLocaleString()} rent to ${landlord.name}!`);
                            checkBankruptcy(prev);
                        }
                    }
                }
            }
        }
    }

    activeCharId = newId;
    document.getElementById("sidebar").classList.add("hidden");
    updateHUD();
    checkWinCondition();
}

function checkBankruptcy(char) {
    if (char.cash < 0 && char.alive) {
        char.alive = false;
        playerMeshes[char.id].visible = false;
        showToast(`💸 ${char.name} went BANKRUPT and is eliminated!`);
    }
}

function checkWinCondition() {
    const alivePlayers = characters.filter(c => c.alive);
    if (alivePlayers.length === 1) {
        showToast(`🏆 ${alivePlayers[0].name} IS THE LAST SURVIVOR AND WINS THE TOWN!`);
    }
}

function updateHUD() {
    if (activeCharId === null) return;
    const c = characters[activeCharId];
    document.getElementById("hud-name").innerText = c.name;
    document.getElementById("hud-cash").innerText = `$${c.cash.toLocaleString()}`;
    document.getElementById("hud-gas").innerText = `⛽ ${c.gas.toFixed(2)} mi`;

    const fedEl = document.getElementById("hud-fed");
    if (c.fedThisTurn) {
        fedEl.innerText = "🍖 Fed (Safe)";
        fedEl.className = "badge fed";
    } else {
        fedEl.innerText = "🍖 Hungry!";
        fedEl.className = "badge red";
    }

    const modeEl = document.getElementById("hud-mode");
    const vehBtn = document.getElementById("btn-vehicle");
    if (c.inCar) {
        modeEl.innerText = "🚗 Driving";
        vehBtn.innerText = "🚶 Exit Car";
    } else {
        modeEl.innerText = "🚶 On Foot";
        vehBtn.innerText = "🚗 Enter Car";
    }
}

// ==========================================
// 5. VEHICLE & MOVEMENT PHYSICS
// ==========================================
function toggleVehicle() {
    if (activeCharId === null) return;
    const c = characters[activeCharId];
    if (!c.alive) return;

    if (c.inCar) {
        c.inCar = false;
        c.pos.x = c.carPos.x - 3.5;
        c.pos.z = c.carPos.z;
        playerMeshes[c.id].position.set(c.pos.x, 0, c.pos.z);
        playerMeshes[c.id].visible = true;
        showToast("Exited vehicle.");
    } else {
        const dist = Math.hypot(c.pos.x - c.carPos.x, c.pos.z - c.carPos.z);
        if (dist > 10) {
            showToast("Walk closer to your car to get in!");
            return;
        }
        c.inCar = true;
        playerMeshes[c.id].visible = false;
        showToast("Entered vehicle! Drive into store parking lots.");
    }
    updateHUD();
}

function hitsPedestrianBarricade(nx, nz) {
    for (const z of barricadeBoxes) {
        if (nx >= z.minX && nx <= z.maxX && nz >= z.minZ && nz <= z.maxZ) {
            return true;
        }
    }
    return false;
}

function updateMovement(dt) {
    if (activeCharId === null) return;
    const c = characters[activeCharId];
    if (!c.alive) return;

    let moveX = input.x;
    let moveZ = input.y;
    if (keys["w"] || keys["arrowup"]) moveZ -= 1;
    if (keys["s"] || keys["arrowdown"]) moveZ += 1;
    if (keys["a"] || keys["arrowleft"]) moveX -= 1;
    if (keys["d"] || keys["arrowright"]) moveX += 1;

    const mag = Math.hypot(moveX, moveZ);
    if (mag > 0.05) {
        moveX /= Math.max(1, mag);
        moveZ /= Math.max(1, mag);

        if (c.inCar) {
            if (c.gas <= 0) {
                showToast("⛽ Out of gas! Use a Gas Can from your Bag or exit car.");
                return;
            }
            const speed = 55;
            const stepX = moveX * speed * dt;
            const stepZ = moveZ * speed * dt;
            const distUnits = Math.hypot(stepX, stepZ);

            c.gas = Math.max(0, c.gas - (distUnits / UNITS_PER_MILE));

            c.carPos.x = THREE.MathUtils.clamp(c.carPos.x + stepX, -480, 480);
            c.carPos.z = THREE.MathUtils.clamp(c.carPos.z + stepZ, -480, 480);
            c.pos.x = c.carPos.x;
            c.pos.z = c.carPos.z;
            c.carRot = Math.atan2(moveX, moveZ);

            carMeshes[c.id].position.set(c.carPos.x, 0, c.carPos.z);
            carMeshes[c.id].rotation.y = c.carRot;
            updateHUD();
        } else {
            const walkSpeed = 24;
            const nx = THREE.MathUtils.clamp(c.pos.x + moveX * walkSpeed * dt, -480, 480);
            const nz = THREE.MathUtils.clamp(c.pos.z + moveZ * walkSpeed * dt, -480, 480);

            if (hitsPedestrianBarricade(nx, nz)) {
                showToast("🚧 Barricade! Only vehicles can enter store parking lots.");
            } else {
                c.pos.x = nx;
                c.pos.z = nz;
                playerMeshes[c.id].position.set(c.pos.x, 0, c.pos.z);
                playerMeshes[c.id].rotation.y = Math.atan2(moveX, moveZ);
            }
        }
    }

    nearbyBuilding = null;
    let closestDist = 14;
    for (const b of buildings) {
        const d = Math.hypot(c.pos.x - b.doorPos.x, c.pos.z - b.doorPos.z);
        if (d < closestDist) {
            closestDist = d;
            nearbyBuilding = b;
        }
    }

    const interactBtn = document.getElementById("btn-interact");
    const banner = document.getElementById("location-banner");
    if (nearbyBuilding) {
        banner.innerText = `📍 Front Door: ${nearbyBuilding.name}`;
        interactBtn.classList.remove("hidden");
        interactBtn.innerText = `🚪 Enter ${nearbyBuilding.name}`;
    } else {
        banner.innerText = "Town Streets (1 sq mi)";
        interactBtn.classList.add("hidden");
    }

    const targetX = c.pos.x;
    const targetZ = c.pos.z;
    const camHeight = c.inCar ? 24 : 18;
    const camDist = c.inCar ? 32 : 24;
    camera.position.lerp(new THREE.Vector3(targetX, camHeight, targetZ + camDist), 0.12);
    camera.lookAt(targetX, 2, targetZ);
}// ==========================================
// 6. BUILDING INTERACTIONS, SHOPS & COMPUTERS
// ==========================================
function triggerInteract() {
    if (!nearbyBuilding || activeCharId === null) return;
    const b = nearbyBuilding;
    const c = characters[activeCharId];
    const body = document.getElementById("modal-body");
    document.getElementById("modal-title").innerText = b.name;
    body.innerHTML = "";

    if (b.type === "house") {
        if (!b.owner) {
            body.innerHTML += `<p>This house is for sale for <strong>$${b.price.toLocaleString()}</strong>.</p>`;
            body.innerHTML += `<button class="m-btn buy" onclick="buyProperty('${b.id}')">🏠 Buy House ($${b.price.toLocaleString()})</button>`;
        } else if (b.owner === c.name) {
            body.innerHTML += `<p>You own this house! Current Tenant: <strong>${getTenantName(b.id) || "None"}</strong></p>`;
            body.innerHTML += `
                <div class="price-row">
                    <span>Turn Rent ($):</span>
                    <input type="number" id="rent-input" value="${b.rentPrice}">
                    <button class="m-btn" onclick="setHouseRent('${b.id}')">Set</button>
                </div>
            `;
            if (!getTenantName(b.id)) {
                body.innerHTML += `<button class="m-btn" onclick="openHomeComputer()">💻 Use In-House Computer</button>`;
            } else {
                body.innerHTML += `<p><em>Your tenant lives here right now, so you can't use the computer.</em></p>`;
            }
        } else {
            body.innerHTML += `<p>Owned by <strong>${b.owner}</strong>. Rent: <strong>$${b.rentPrice.toLocaleString()}/turn</strong>.</p>`;
            if (c.rentedHouseId === b.id) {
                body.innerHTML += `<p>✅ You rent and live in this house!</p>`;
                body.innerHTML += `<button class="m-btn" onclick="openHomeComputer()">💻 Use In-House Computer</button>`;
                body.innerHTML += `<button class="m-btn danger" onclick="leaveRent()">Move Out</button>`;
            } else {
                body.innerHTML += `<button class="m-btn buy" onclick="rentHouse('${b.id}')">🔑 Rent House ($${b.rentPrice.toLocaleString()}/turn)</button>`;
            }
        }
    } else if (b.type === "restaurant") {
        body.innerHTML += `<p>Owner: <strong>${b.owner || "City (For Sale)"}</strong></p>`;
        body.innerHTML += `<button class="m-btn buy" onclick="eatRestaurant('${b.id}')">🍔 Buy & Eat ${b.food} ($${b.foodPrice.toLocaleString()})</button>`;

        if (!b.owner) {
            body.innerHTML += `<hr><button class="m-btn" onclick="buyProperty('${b.id}')">🏢 Buy Restaurant ($${b.price.toLocaleString()})</button>`;
        } else if (b.owner === c.name) {
            body.innerHTML += `<hr>
                <div class="price-row">
                    <span>Set ${b.food} Price ($):</span>
                    <input type="number" id="food-price-input" value="${b.foodPrice}">
                    <button class="m-btn" onclick="setFoodPrice('${b.id}')">Update</button>
                </div>
            `;
        }
    } else if (b.type === "store") {
        body.innerHTML += `<p>Owner: <strong>${b.owner || "Independent (For Sale)"}</strong></p>`;
        Object.keys(b.stock).forEach(item => {
            const qty = b.stock[item];
            const price = b.prices[item];
            const label = formatItemName(item);
            body.innerHTML += `
                <div class="price-row">
                    <span>${label} (Stock: ${qty}) - $${price.toLocaleString()}</span>
                    <button class="m-btn buy" ${qty <= 0 ? "disabled" : ""} onclick="buyStoreItem('${b.id}', '${item}')">Buy</button>
                </div>
            `;
        });

        if (!b.owner) {
            body.innerHTML += `<hr><button class="m-btn" onclick="buyProperty('${b.id}')">🏪 Buy Store ($${b.price.toLocaleString()})</button>`;
        } else if (b.owner === c.name) {
            body.innerHTML += `<hr><h4>Owner Price Controls</h4>`;
            Object.keys(b.prices).forEach(item => {
                body.innerHTML += `
                    <div class="price-row">
                        <span>${formatItemName(item)} ($):</span>
                        <input type="number" id="store-price-${item}" value="${b.prices[item]}">
                        <button class="m-btn" onclick="setStoreItemPrice('${b.id}', '${item}')">Set</button>
                    </div>
                `;
            });
        }
    } else if (b.type === "tower") {
        body.innerHTML += `<p>Controls town-wide internet access! Owner: <strong>${b.owner || "Unowned"}</strong></p>`;
        if (!b.owner) {
            body.innerHTML += `<button class="m-btn buy" onclick="buyProperty('${b.id}')">📡 Buy Internet Tower ($${b.price.toLocaleString()})</button>`;
        } else {
            body.innerHTML += `<p>Internet is shut off for everyone except ${b.owner} (and anyone with a Router).</p>`;
        }
    } else if (b.type === "bank") {
        body.innerHTML += `<p>Owner: <strong>${b.owner || "Federal Reserve"}</strong></p>`;
        if (c.inventory.painting > 0) {
            body.innerHTML += `<button class="m-btn buy" onclick="sellPainting()">🎨 Sell Da Vinci / Bob Ross Painting ($25,000,000)</button>`;
        }
        body.innerHTML += `
            <div class="price-row">
                <input type="text" id="bank-code-input" placeholder="5-Digit Code" maxlength="5">
                <button class="m-btn buy" onclick="redeemBankCode()">🎰 Claim $1M</button>
            </div>
        `;
        if (!b.owner) {
            body.innerHTML += `<hr><button class="m-btn" onclick="buyProperty('${b.id}')">🏦 Buy The Bank ($${b.price.toLocaleString()})</button>`;
        }
    }

    document.getElementById("modal-overlay").classList.remove("hidden");
}

function openHomeComputer() {
    const c = characters[activeCharId];
    const hasInternet = (internetTowerOwner === null || internetTowerOwner === c.name || c.inventory.router > 0);
    const body = document.getElementById("modal-body");
    document.getElementById("modal-title").innerText = "💻 Home Computer";

    if (!hasInternet) {
        body.innerHTML = `<p style="color:#ff5252;"><strong>🚫 NO INTERNET CONNECTION!</strong></p>
        <p>${internetTowerOwner} bought the Internet Tower and cut off the town! Buy a Router from a store to get back online.</p>`;
        return;
    }

    body.innerHTML = `
        <p style="color:#69f0ae;">🟢 Connected to Internet (Delivery Available)</p>
        <button class="m-btn buy" onclick="buyOnline('gasCan', 1000)">⛽ Order Delivery Gas Can ($1,000)</button>
        <button class="m-btn buy" onclick="buyOnline('gatorade', 100)">⚡ Order Delivery Gatorade ($100)</button>
        <hr>
        <h4>🎰 High-Stakes Online Gambling</h4>
        <p>Bet $5 for a 0.1% chance to win $1,000,000! (Remember your 5-digit code for the Bank!)</p>
        <button class="m-btn danger" onclick="gambleOnline()">🎲 Gamble $5</button>
        <div id="gamble-result"></div>
    `;
}

function buyOnline(item, cost) {
    const c = characters[activeCharId];
    if (c.cash < cost) return showToast("Not enough cash!");
    c.cash -= cost;
    c.inventory[item]++;
    updateHUD();
    showToast(`Delivered ${formatItemName(item)} to your Bag!`);
}

function gambleOnline() {
    const c = characters[activeCharId];
    if (c.cash < 5) return showToast("Need $5 to gamble!");
    c.cash -= 5;
    updateHUD();

    const resDiv = document.getElementById("gamble-result");
    if (Math.random() < 0.001) {
        const code = Math.floor(10000 + Math.random() * 90000).toString();
        c.gambleCodes.push(code);
        resDiv.innerHTML = `<p style="color:#ffd740; font-size:1.1rem; margin-top:8px;">🎉 JACKPOT! WRITE THIS DOWN: <strong>${code}</strong><br>Take this code to the Bank computer for $1,000,000!</p>`;
    } else {
        resDiv.innerHTML = `<p style="color:#aaa; margin-top:6px;">Lost $5. Try again!</p>`;
    }
}

function redeemBankCode() {
    const c = characters[activeCharId];
    const code = document.getElementById("bank-code-input").value.trim();
    const idx = c.gambleCodes.indexOf(code);
    if (idx === -1) {
        showToast("❌ Invalid 5-digit code!");
        return;
    }
    c.gambleCodes.splice(idx, 1);
    c.cash += 1000000;
    updateHUD();
    closeModal();
    showToast("💰 Code verified! Bank awarded $1,000,000!");
}

function sellPainting() {
    const c = characters[activeCharId];
    if (c.inventory.painting <= 0) return;
    c.inventory.painting--;
    c.cash += 25000000;
    updateHUD();
    closeModal();
    showToast("🎨 Sold Da Vinci/Bob Ross Masterpiece for $25,000,000!");
}

// ==========================================
// 7. PROPERTY, RENT & INVENTORY ACTIONS
// ==========================================
function buyProperty(id) {
    const b = buildings.find(x => x.id === id);
    const c = characters[activeCharId];
    if (c.cash < b.price) return showToast("Not enough cash!");
    c.cash -= b.price;
    b.owner = c.name;
    if (b.type === "tower") internetTowerOwner = c.name;
    updateHUD();
    triggerInteract();
    showToast(`🎉 ${c.name} now owns ${b.name}!`);
}

function getTenantName(houseId) {
    const tenant = characters.find(ch => ch.rentedHouseId === houseId);
    return tenant ? tenant.name : null;
}

function setHouseRent(id) {
    const b = buildings.find(x => x.id === id);
    const val = parseInt(document.getElementById("rent-input").value);
    if (val >= 0) {
        b.rentPrice = val;
        showToast(`Rent updated to $${val.toLocaleString()}/turn.`);
    }
}

function rentHouse(id) {
    const b = buildings.find(x => x.id === id);
    const c = characters[activeCharId];
    if (getTenantName(id)) return showToast("Someone already rents this house!");
    c.rentedHouseId = id;
    triggerInteract();
    showToast(`🔑 You are now renting ${b.name}!`);
}

function leaveRent() {
    characters[activeCharId].rentedHouseId = null;
    triggerInteract();
    showToast("Moved out of rental house.");
}

function eatRestaurant(id) {
    const b = buildings.find(x => x.id === id);
    const c = characters[activeCharId];
    if (c.cash < b.foodPrice) return showToast("Not enough cash for food!");
    c.cash -= b.foodPrice;
    c.fedThisTurn = true;

    if (b.owner && b.owner !== c.name) {
        const ownerChar = characters.find(ch => ch.name === b.owner);
        if (ownerChar) ownerChar.cash += b.foodPrice;
    }
    updateHUD();
    closeModal();
    showToast(`🍔 Ate ${b.food}! You survived this turn.`);
}

function setFoodPrice(id) {
    const b = buildings.find(x => x.id === id);
    const val = parseInt(document.getElementById("food-price-input").value);
    if (val >= 0) {
        b.foodPrice = val;
        showToast(`${b.food} price set to $${val.toLocaleString()}!`);
    }
}

function buyStoreItem(id, item) {
    const b = buildings.find(x => x.id === id);
    const c = characters[activeCharId];
    const price = b.prices[item];
    if (b.stock[item] <= 0) return showToast("Out of stock!");
    if (c.cash < price) return showToast("Not enough cash!");

    c.cash -= price;
    b.stock[item]--;
    c.inventory[item]++;

    if (b.owner && b.owner !== c.name) {
        const ownerChar = characters.find(ch => ch.name === b.owner);
        if (ownerChar) ownerChar.cash += price;
    }
    updateHUD();
    triggerInteract();
    showToast(`Bought ${formatItemName(item)}!`);
}

function setStoreItemPrice(id, item) {
    const b = buildings.find(x => x.id === id);
    const val = parseInt(document.getElementById(`store-price-${item}`).value);
    if (val >= 0) {
        b.prices[item] = val;
        showToast(`Price updated to $${val.toLocaleString()}!`);
    }
}

function openInventoryModal() {
    if (activeCharId === null) return;
    const c = characters[activeCharId];
    const body = document.getElementById("modal-body");
    document.getElementById("modal-title").innerText = `🎒 ${c.name}'s Inventory`;
    body.innerHTML = `
        <div class="price-row">
            <span>⛽ Gas Cans: <strong>${c.inventory.gasCan}</strong> (Refills 5 mi)</span>
            <button class="m-btn buy" ${c.inventory.gasCan <= 0 ? "disabled" : ""} onclick="useGasCan()">Refuel</button>
        </div>
        <div class="price-row">
            <span>⚡ Gatorades: <strong>${c.inventory.gatorade}</strong> (Counts as Meal)</span>
            <button class="m-btn buy" ${c.inventory.gatorade <= 0 ? "disabled" : ""} onclick="drinkGatorade()">Drink</button>
        </div>
        <div class="price-row">
            <span>📡 Routers: <strong>${c.inventory.router}</strong> (Bypasses Tower)</span>
            <span>${c.inventory.router > 0 ? "✅ Active" : "None"}</span>
        </div>
        <div class="price-row">
            <span>🎨 Da Vinci/Bob Ross Painting: <strong>${c.inventory.painting}</strong></span>
            <span>Sell at Bank</span>
        </div>
    `;
    document.getElementById("modal-overlay").classList.remove("hidden");
}

function useGasCan() {
    const c = characters[activeCharId];
    if (c.inventory.gasCan <= 0) return;
    c.inventory.gasCan--;
    c.gas = 5.0;
    updateHUD();
    openInventoryModal();
    showToast("⛽ Tank refilled to 5.00 miles!");
}

function drinkGatorade() {
    const c = characters[activeCharId];
    if (c.inventory.gatorade <= 0) return;
    c.inventory.gatorade--;
    c.fedThisTurn = true;
    updateHUD();
    openInventoryModal();
    showToast("⚡ Drank Gatorade! Hunger satisfied for this turn.");
}

function formatItemName(key) {
    const map = { gasCan: "Gas Can", gatorade: "Gatorade", router: "Router", painting: "Da Vinci/Bob Ross Painting" };
    return map[key] || key;
}

function closeModal() {
    document.getElementById("modal-overlay").classList.add("hidden");
}

let toastTimer;
function showToast(msg) {
    const t = document.getElementById("toast");
    t.innerText = msg;
    t.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 3500);
}

// ==========================================
// 8. MAIN ANIMATION LOOP
// ==========================================
let lastTime = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    updateMovement(dt);
    renderer.render(scene, camera);
}

window.onload = () => {
    init3D();
    setupTouchJoystick();
    toggleSidebar();
    requestAnimationFrame(animate);
};
