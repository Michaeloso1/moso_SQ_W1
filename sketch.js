// Side Quest 1: Static Scene — Exit 8 theme
// Requirements met: background(), image(), text(), one shape

let corridorImg;

function preload() {
  corridorImg = loadImage('assets/images/corridor.png');
}

function setup() {
  createCanvas(640, 480);
  noLoop(); // static scene — draw once
}

function draw() {
  // 1. background()
  background(15, 15, 20);

  // 2. image()
  image(corridorImg, 20, 20, width - 40, height - 160);

  // 3. shape — exit door frame
  fill(40, 40, 45);
  stroke(200, 200, 210);
  strokeWeight(3);
  rectMode(CENTER);
  rect(width / 2, height - 90, 100, 140, 4);
  noStroke();
  fill(10, 10, 10);
  ellipse(width / 2 + 30, height - 90, 8, 8);

  // 4. text()
  fill(230, 230, 230);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(28);
  textFont('Courier New');
  text('EXIT 8', width / 2, height - 30);

  fill(180);
  textSize(14);
  text('No anomaly detected. Proceed forward.', width / 2, height - 8);
}