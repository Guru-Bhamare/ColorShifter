const screen = {
    WIDTH: 1920,
    HEIGHT: 1080,
    FPS: 60,
    Title: "Color Shifter",
};

const palletes = {
    red: {
        glowCenter: { r: 226, g: 75, b: 74, a: 150 },
        glowSide: { r: 226, g: 75, b: 74, a: 0 },
        glowMain: { r: 226, g: 75, b: 74, a: 255 },
    },
    yellow: {
        glowCenter: { r: 255, g: 193, b: 7, a: 150 },
        glowSide: { r: 255, g: 193, b: 7, a: 0 },
        glowMain: { r: 255, g: 193, b: 7, a: 255 },
    },
    green: {
        glowCenter: { r: 76, g: 175, b: 80, a: 150 },
        glowSide: { r: 76, g: 175, b: 80, a: 0 },
        glowMain: { r: 76, g: 175, b: 80, a: 255 },
    }
};

const bulletConfig = {
    radius: 3,
    outerBorderRadius: 5,
    speed: 5,
    pallete: {
        lightBlueGlowCenter: { r: 100, g: 181, b: 246, a: 150 },
        lightBlueGlowSide: { r: 100, g: 181, b: 246, a: 0 },
        lightBlueGlowMain: { r: 100, g: 181, b: 246, a: 255 },
    }
};

const player = {
    radius: 7,
    borderRadius: 13,
    position: { x: screen.WIDTH / 2, y: screen.HEIGHT / 2 },
    speed: 5,
};

const particle = {
    maxAngle: 360,
    maxSpreadRadius: 70,
    maxSpeed: 3,
    particlesPerCollapse: 100,
    opacityDecrement: 4,
    radius: 3,
    outerBorderRadius: 5,
};

const enemyConfig = {
    radius: 7,
    outerBorderRadius: 15,
    speed: 3,
};

const probabilities = [0.5, 0.3, 0.2];

module.exports = {
    palletes,
    bulletConfig,
    probabilities,
    player,
    screen,
    particle,
    enemyConfig,
};
