const g = require('./geometry');
const r = require('raylib');
const { particle } = require('./config');

const getX = function (originX, radius, angle) {
    return originX + radius * Math.cos(g.degreeToRadient(angle));
};

const getY = function (originY, radius, angle) {
    return originY + radius * Math.sin(g.degreeToRadient(angle));
};

const createParticle = function (x, y, radius, angle, speed, pallete) {
    const position = { x, y };
    const destination = {
        x: getX(x, radius, angle),
        y: getY(y, radius, angle)
    };
    return {
        angle, radius, speed, position, destination, p: pallete
    };
};

const createRandomParticle = function ({ x, y }, enemy) {
    const p = enemy.pallete;
    const angle = Math.random() * particle.maxAngle;
    const radius = Math.random() * particle.maxSpreadRadius;

    const speed = Math.ceil(Math.random() * particle.maxSpeed);
    return createParticle(x, y, radius, angle, speed, p);
};

const createMultipleParticles = function (bullet, particles, enemy) {
    for (let i = 0; i < particle.particlesPerCollapse; i++) {
        particles.push(createRandomParticle(bullet, enemy));
    }
};

const drawParticle = function (x, y, pallete) {
    r.DrawCircleGradient(x, y, particle.outerBorderRadius, pallete.glowCenter, pallete.glowSide);
    r.DrawCircle(x, y, particle.radius, pallete.glowMain);
};

const drawParicles = function (particles) {
    for (const particle of particles) {
        const { position: { x, y } } = particle;
        const { p: pallete } = particle;
        drawParticle(x, y, pallete);
    }
};

const updateParticle = function (particle, i) {
    const { destination, position, speed } = particle;
    return (g.moveToDestination(destination, position, speed));
};

const decrementOpacity = function (particle, opacityDecrement) {
    particle.p.glowMain.a -= opacityDecrement;
};

const updateParticles = function (particles) {
    for (let i = 0; i < particles.length; i++) {
        decrementOpacity(particles[i], particle.opacityDecrement);
        if (updateParticle(particles[i], i)) particles.splice(i, 1);
    }
};

module.exports = {
    createMultipleParticles,
    updateParticles,
    drawParicles,
};