
const planets = {
    "Merkuriy": "Merkuriy Quyoshga eng yaqin sayyora. U Quyosh atrofida taxminan 88 kunda aylanadi.",
    "Venera": "Venera juda issiq sayyora bo‘lib, uning atmosferasi asosan karbonat angidriddan iborat.",
    "Yer": "Yer biz yashaydigan sayyora. Unda suyuq suv va hayot mavjud.",
    "Mars": "Mars qizil sayyora deb ataladi. Olimlar unda hayot izlarini o‘rganmoqda.",
    "Yupiter": "Yupiter Quyosh tizimidagi eng katta sayyora hisoblanadi.",
    "Saturn": "Saturn o‘zining katta va chiroyli halqalari bilan mashhur.",
    "Uran": "Uran muzli gigant sayyora bo‘lib, o‘z o‘qi atrofida yonboshlab aylanadi.",
    "Neptun": "Neptun Quyosh tizimidagi eng uzoq sayyora."
};

function showPlanet(name) {
    document.getElementById("planetName").innerText = name;
    document.getElementById("planetInfo").innerText = planets[name];
    document.getElementById("planetModal").style.display = "flex";
}

function closePlanet() {
    document.getElementById("planetModal").style.display = "none";
}

function startJourney() {
    window.location.href = "space.html";
}

// KOSMIK MISSIYALAR

let score = 0;
let activeMission = null;
let missionFinished = false;

const destinations = {
    "Quyosh": {x:0, y:0, z:-18},
    "Yer": {x:-8, y:1, z:-25},
    "Mars": {x:10, y:0, z:-30},
    "Yupiter": {x:20, y:2, z:-48},
    "Saturn": {x:-23, y:1, z:-48}
};

function startMission() {
    const name = document.getElementById("selected").innerText;

    activeMission = destinations[name];
    missionFinished = false;

    document.getElementById("missionStatus").innerText =
        name + " sayyorasiga uching!";

}

function checkMission() {

    if (!activeMission || missionFinished) return;

    const camera = document.querySelector("a-camera");

    const position = new THREE.Vector3();

    camera.object3D.getWorldPosition(position);

    const dx = position.x - activeMission.x;
    const dy = position.y - activeMission.y;
    const dz = position.z - activeMission.z;

    const distance = Math.sqrt(dx*dx + dy*dy + dz*dz);

    document.getElementById("distance").innerText =
        "Masofa: " + distance.toFixed(1) + " m";

    if (distance < 5) {

        missionFinished = true;
        score += 100;

        document.getElementById("score").innerText = score;

        document.getElementById("missionStatus").innerText =
            "🏆 Missiya muvaffaqiyatli bajarildi! +100 ball";

    }
}

function missionLoop() {
    checkMission();
    requestAnimationFrame(missionLoop);
}

missionLoop();
