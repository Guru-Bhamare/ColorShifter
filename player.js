const r = require('raylib');
const g = require('./geometry');


const draw = function (player) {
    const { x, y } = player.position;
    r.DrawCircle(x, y, player.radius, r.WHITE);
    r.DrawCircleLines(x, y, player.borderRadius, r.WHITE)

}

const move = function (player) {
    const mousePosition = r.GetMousePosition();
    g.moveToDestination(mousePosition, player.position, player.speed);
}

module.exports = {
    move,
    draw,
}