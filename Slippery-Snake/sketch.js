let _width = window.innerWidth;
let _height = window.innerHeight;


var bodySize = 40

var snake = []

var startingSize = 3 //starting size of snake

var direction

var moveDelay = 0.2
var moveTimer = moveDelay

var movedThisStep = false

var appleSpawn


var eatenApple = true

function setup() {
    document.getElementsByTagName("BODY")[0].onresize = function() {fixResize()};
    createCanvas(_width, _height);
    setTimeout(0);
    rectMode(CENTER);

    for (var i = 0; i < startingSize; i += 1 ) { // adds positions to the snake using its starting size
        var pos = createVector(i*bodySize,bodySize);
        snake.push(pos);
    }

    direction = createVector(bodySize,0);

}

function draw() {

    background(30);

    for (var i = 0; i < snake.length; i += 1 ) { // bygger snoken

        colorMode(HSL); // WIP med färger ---------------------------------------
        let hue = (snake[i].x + snake[i].y)*0.6
        hue = hue % 360
        let c = color(hue, 100, 70);
        fill(c)

        if (i === snake.length - 1) { // runt orm huvud
            circle(snake[i].x, snake[i].y, bodySize+14);
            fill(0);
            circle(snake[i].x - 15, snake[i].y, 15);
            circle(snake[i].x + 15, snake[i].y, 15);

            fill(255);
            circle(snake[i].x - 13, snake[i].y - 2, 10);
            circle(snake[i].x + 16, snake[i].y - 2, 10);

            circle(snake[i].x - 19, snake[i].y + 3, 5);
            circle(snake[i].x + 10, snake[i].y + 3, 5);

        } else {
            rect(snake[i].x, snake[i].y, bodySize);
        }

        colorMode(RGB);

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
        
        if (newPos.x > _width) {
            newPos.x = 0
        } else if (newPos.x < 0) {
            newPos.x = floor(_width/bodySize)*bodySize
        }
        if (newPos.y > _height) {
            newPos.y = 0
        } else if (newPos.y < 0) {
            newPos.y = floor(_height/bodySize)*bodySize
        }

        snake.push(newPos);

        if (newPos.equals(appleSpawn) === false )  {
            snake.shift(); 
        } else {
            eatenApple = true
        }

        moveTimer = moveDelay
        movedThisStep = false
    }

    for (var i = 0; i < snake.length - 1; i += 1 ) {
        if (snake[i].equals(snake.at(-1))) {
            reset();
        }
    }

    // APPLES ---------------------------------------------------


    if (eatenApple === true) {
            var appleMultiplier = createVector(
                int(random(2, 20)),
                int(random(2, 20))
            );
    
        appleSpawn = p5.Vector.mult(appleMultiplier, bodySize); 

        eatenApple = false;

    }
    

    fill(255,0,0);
    circle(appleSpawn.x, appleSpawn.y, bodySize);
    fill(255,255,255);
}




function reset() {

    moveTimer = 9999

    rectMode(CORNER);

    fill(50,50,50); // button
    stroke(200);
    strokeWeight(5);
    rect(_width/2 -200,_height/2 +50,400,100);

    textSize(50);
    textAlign(CENTER);

    noStroke(); // text on the button
    fill(200);
    text("play again?", _width/2, _height/2 +118);

    appleSpawn = createVector(-10,-10)

    if (mouseX >= _width/2 -200 && mouseX <= _width/2 +200 && mouseY >= _height/2 +50 && mouseY <= _height/2 +150) {
        fill(100);
        rect(_width/2 -200,_height/2 +50,400,100);
        fill(255);
        text("play again?", _width/2, _height/2 +118);
        


        if (mouseIsPressed) {
            
            snake = [];

            for (var i = 0; i < startingSize; i += 1 ) { // adds positions to the snake using its starting size
                var pos = createVector(i*bodySize,bodySize);
                snake.push(pos);
            }

            direction = createVector(bodySize,0);

            moveTimer = moveDelay;
            movedThisStep = false;
            eatenApple = true;

        
        }
    }

    rectMode(CENTER);

}



function fixResize() {
    _width = window.innerWidth;
    _height = window.innerHeight;

    resizeCanvas(_width, _height);
}