const g = require('./geometry');
const r = require('raylib');
const p = require('./particles');
const { bulletConfig } = require('./config');
const { radius, outerBorderRadius, speed } = bulletConfig;

const drawBullet = function (bullet) {
    const { lightBlueGlowCenter, lightBlueGlowMain, lightBlueGlowSide } = bullet.pallete;
    const { x, y } = { ...bullet.origin };
    r.DrawCircleGradient(x, y, outerBorderRadius, lightBlueGlowCenter, lightBlueGlowSide);
    r.DrawCircle(x, y, radius, lightBlueGlowMain);
};

const drawBullets = function (bullets) {
    for (const bullet of bullets) {
        drawBullet(bullet);
    }
};

const updateBullet = function (bullets, i) {
    const { destination, origin } = bullets[i];
    if (g.moveToDestination(destination, origin, speed)) {
        bullets.splice(i, 1);
    };
};

const updateBullets = function (enemies, bullets, particles) {
    for (let i = 0; i < bullets.length; i++) {
        updateBullet(bullets, i);
        handleBulletEnemyCollision(enemies, bullets, particles);
    }
};

const getClosestEnemy = function (player, enemies) {
    let closestDistance = Infinity;
    let closestEnemy;

    for (const enemy of enemies) {
        const { distance } = g.getDistance(enemy.position, player.position);
        if (distance < closestDistance) {
            closestDistance = distance;
            closestEnemy = enemy;
        }
    }
    return closestEnemy;
};

const createBullet = function (player, enemies, bullets) {
    const closestEnemy = getClosestEnemy(player, enemies, bullets);
    if (!closestEnemy) return;

    bullets.push({
        destination: { ...closestEnemy.position },
        origin: { ...player.position },
        ...bulletConfig,
    });
};

const handleBulletEnemyCollision = function (enemies, bullets, particles) {
    for (let bulletIdx = 0; bulletIdx < bullets.length; bulletIdx++) {
        for (let enemyIdx = 0; enemyIdx < enemies.length; enemyIdx++) {

            if (g.checkCollision(
                { position: bullets[bulletIdx].origin, radius: bullets[bulletIdx].radius },
                enemies[enemyIdx])) {

                p.createMultipleParticles(bullets[bulletIdx].origin, particles, enemies[enemyIdx]);
                bullets.splice(bulletIdx, 1);
                enemies.splice(enemyIdx, 1);
                break;
            }
        }
    }
};

module.exports = {
    createBullet,
    updateBullets,
    drawBullets,
    isEnemyShooted: handleBulletEnemyCollision,
}

