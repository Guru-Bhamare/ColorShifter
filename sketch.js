const p = require('./player');
const r = require('raylib');
const e = require('./enemy');
const b = require('./bullet');
const pr = require('./particles');
const { player, screen } = require('./config');

const setup = function () {

    const bullets = [];
    const enemies = [];
    const particles = [];

    const game = {
        timer: 0,
        autoFire: true,
    };

    const pallete = {
        bg: { r: 14, g: 16, b: 32, a: 255 },
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.Title);
    r.SetMousePosition(screen.WIDTH / 2, screen.HEIGHT / 2);
    r.SetTargetFPS(screen.FPS);

    return { enemies, bullets, game, pallete, particles };
};

const running = function () {
    return !r.WindowShouldClose();
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(world.pallete.bg);

    p.draw(player);
    e.drawEnemies(world.enemies);
    b.drawBullets(world.bullets);
    pr.drawParicles(world.particles);

    r.EndDrawing();
};

const update = function (world) {

    p.move(player);
    e.moveEnemies(player, world.enemies);

    if (r.IsKeyPressed(r.KEY_SPACE)) {
        world.game.autoFire = !world.game.autoFire;
    }

    if (world.game.timer % 10 === 0) {
        const enemy = e.createRandomEnemy(screen);
        world.enemies.push(enemy);
    };

    if (world.game.autoFire) {
        if (world.game.timer % 10 === 0) {
            b.createBullet(player, world.enemies, world.bullets);
        };
    }

    if (world.game.timer % 50 === 0) {
        e.changeEnemiesColor(world.enemies);
    };

    b.updateBullets(world.enemies, world.bullets, world.particles);
    world.game.timer++;

    pr.updateParticles(world.particles);

};

const tearDown = function () {
    return r.CloseWindow();
};

module.exports = {
    setup,
    running,
    draw,
    update,
    tearDown,
};           