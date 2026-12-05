let _width = window.innerWidth;
let _height = window.innerHeight;


var bodySize = 40

var snake = []

var startingSize = 3 //starting size of snake

var direction

var moveDelay = 0.2
var moveTimer = moveDelay

var movedThisStep = false

function setup() {
    document.getElementsByTagName("BODY")[0].onresize = function() {fixResize()};
    createCanvas(_width, _height);
    setTimeout(0);
    rectMode(CENTER);

    for (var i = 0; i < startingSize; i += 1 ) { // adds positions to the snake using its starting size
        var pos = createVector(i*bodySize + _width/2, _height/2);
        snake.push(pos);
    }

    direction = createVector(bodySize,0);

}

function draw() {

    background(30);

    for (var i = 0; i < snake.length; i += 1 ) { // bygger snoken
        rect(snake[i].x, snake[i].y, bodySize);
    }

    if (movedThisStep === false) {


        var previousDirection = direction

        if (keyIsDown(RIGHT_ARROW) || keyIsDown('d') && direction.x != -bodySize) { // controls för ormen
            direction = createVector(bodySize,0);
        } else if (keyIsDown(LEFT_ARROW) || keyIsDown('a') && direction.x != bodySize) {
            direction = createVector(-bodySize,0);
        } else if (keyIsDown(UP_ARROW) || keyIsDown('w') && direction.y != bodySize) {
            direction = createVector(0,-bodySize);
        } else if (keyIsDown(DOWN_ARROW) || keyIsDown('s') && direction.y != -bodySize) {
            direction = createVector(0,bodySize);
        }

        if (previousDirection.x === direction.x && previousDirection.y === direction.y ) {
            movedThisStep = false
        } else {movedThisStep = true}
    }

    moveTimer -= deltaTime/1000

    if (moveTimer <= 0) {
        var newPos = p5.Vector.add(snake[snake.length-1],(direction));
        snake.push(newPos);
        snake.shift();
        moveTimer = moveDelay
        movedThisStep = false
    }

    text(snake.length,200,200); // debug

}

function fixResize() {
    _width = window.innerWidth;
    _height = window.innerHeight;

    resizeCanvas(_width, _height);
}