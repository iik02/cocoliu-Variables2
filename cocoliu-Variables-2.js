let posX, posY, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);

  posX = width/2;
  posY = height/2;
  d = 100;
}

function draw() {
  background(245,191,200,5);
  stroke(225,144,245);
  strokeWeight(2);
  fill (216,191,245);
  circle(posX, posY, d);
  fill (245,105,212);
  circle(posX, posY, d/2);
  stroke(225,144,245);
  strokeWeight(2);
  noFill();
  rect(posX, posY, d/4);
  posX += 0.2;
  
}
