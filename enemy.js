const g = require('./geometry')
const r = require('raylib');
const { random } = require('./math');
const { probabilities, palletes, enemyConfig } = require('./config')

const copyObject = function (pallete) {
    return {
        glowCenter: { ...pallete.glowCenter },
        glowSide: { ...pallete.glowSide },
        glowMain: { ...pallete.glowMain }
    }
}

const chooseRandomKey = function (keys) {
    return keys[random((keys.length - 1))];
}

const chooseBasedOnProbability = function (keys, probabilities, randomNumber) {
    let cumulative = 0;
    for (let i = 0; i < probabilities.length; i++) {
        cumulative += probabilities[i];
        if (cumulative > randomNumber) {
            return keys[i];
        }
    }
}

const chooseWeightedKey = function (keys) {
    const randomNumber = Math.random();
    return chooseBasedOnProbability(keys, probabilities, randomNumber)
}

const generateRandomEdgeCoordinate = function ({ WIDTH, HEIGHT }) {
    const x = [0, WIDTH][random(1)];
    const y = [0, HEIGHT][random(1)];
    const coordinates = {
        x,
        y,
    }
    const keys = Object.keys(coordinates);
    const selectedKey = chooseRandomKey(keys);
    const selectedDimesion = selectedKey === 'x' ? WIDTH : HEIGHT;
    coordinates[selectedKey] = random(selectedDimesion);
    return coordinates;
}

const createEnemy = function (position, pallete) {
    const enemy = {
        ...enemyConfig,
        position,
        pallete: copyObject(pallete),
    }
    return enemy;
}

const createRandomEnemy = function ({ WIDTH, HEIGHT }) {
    const position = generateRandomEdgeCoordinate({ WIDTH, HEIGHT });
    const weightedKey = chooseWeightedKey(Object.keys(palletes));
    const selectedPallete = palletes[weightedKey];

    return createEnemy(position, selectedPallete)
}

const drawEnemy = function (x, y, enemy) {
    const { glowCenter, glowSide, glowMain } = enemy.pallete;
    const { radius, outerBorderRadius } = enemy;
    r.DrawCircleGradient(x, y, outerBorderRadius, glowCenter, glowSide)
    r.DrawCircle(x, y, radius, glowMain);
}

const drawEnemies = function (enemies) {
    for (const enemy of enemies) {
        const { x, y } = enemy.position;
        drawEnemy(x, y, enemy);
    }
}

const moveEnemy = function (destination, enemy) {
    const { position: enemyPosition, speed: enemySpeed } = enemy;
    g.moveToDestination(destination, enemyPosition, enemySpeed)
}

const moveEnemies = function (player, enemies) {
    for (const enemy of enemies) {
        moveEnemy(player.position, enemy)
    }
}

const changeEnemyColor = function (enemy, pallete) {
    enemy.pallete = pallete;
}

const changeEnemiesColor = function (enemies) {
    for (const enemy of enemies) {
        const weightedKey = chooseWeightedKey(Object.keys(palletes));
        const pallete = copyObject(palletes[weightedKey]);
        changeEnemyColor(enemy, pallete);
    }
}

module.exports = {
    drawEnemies,
    moveEnemies,
    createRandomEnemy,
    changeEnemiesColor,
    chooseBasedOnProbabilities: chooseBasedOnProbability,
}       