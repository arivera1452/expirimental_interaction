let angle = 0;
var r;
var g;
var b;
var a;

// cirlce
function sketch1(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  p.draw = function () {
    r = p.random(255); 
    g = p.random(255);
    b = p.random(255); 
    a = p.random(100,255);
    p.stroke(0);
    p.fill(r, g, b, a);
    p.circle(p.mouseX, p.mouseY, 60);
  };
}

new p5(sketch1);

// square
function sketch2(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.rectMode(p.CENTER);
    p.angleMode(p.DEGREES);
    p.background(255);
    p.fill(250, 128, 114, 150);
  };

  p.draw = function () {
    p.translate(p.mouseX, p.mouseY);
    p.rotate(angle);
    p.square(0, 0, 50);
    
    angle += 2;
  };
}

new p5(sketch2);


// triangle
function sketch3(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  let width = 60, height = 60

  p.draw = function () {
    r = p.random(100);
    p.fill(100, 30, 234, r);
    p.triangle(p.mouseX - 20, p.mouseY - 20, p.mouseX - 20, p.mouseY + height - 20, p.mouseX + width - 20, p.mouseY + height - 20);
  };
}

new p5(sketch3);

// line
function sketch4(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
    p.stroke(0);
    p.strokeWeight(2);
  };

  let width = 50, height = 50

  p.draw = function () {
    p.line(p.mouseX - p.random(30), p.mouseY + p.random(30), p.mouseX + height, p.mouseY + width);
  };
}

new p5(sketch4);

// square
function sketch2(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.rectMode(p.CENTER);
    p.angleMode(p.DEGREES);
    p.background(255);
    p.fill(250, 128, 114, 150);
  };

  p.draw = function () {
    p.translate(p.mouseX, p.mouseY);
    p.rotate(angle);
    p.square(0, 0, 50);
    
    angle += 2;
  };
}

new p5(sketch2);

// circle
function sketch1(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  p.draw = function () {
    r = p.random(255); 
    g = p.random(255);
    b = p.random(255); 
    a = p.random(100,255);
    p.stroke(0);
    p.fill(r, g, b, a);
    p.circle(p.mouseX, p.mouseY, 60);
  };
}

new p5(sketch1);

// line
function sketch4(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
    p.stroke(0);
    p.strokeWeight(2);
  };

  let width = 50, height = 50

  p.draw = function () {
    p.line(p.mouseX - p.random(30), p.mouseY + p.random(30), p.mouseX + height, p.mouseY + width);
  };
}

new p5(sketch4);

// triangle
function sketch3(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  let width = 60, height = 60

  p.draw = function () {
    r = p.random(100);
    p.fill(100, 30, 234, r);
    p.triangle(p.mouseX - 20, p.mouseY - 20, p.mouseX - 20, p.mouseY + height - 20, p.mouseX + width - 20, p.mouseY + height - 20);
  };
}

new p5(sketch3);

// triangle
function sketch3(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  let width = 60, height = 60

  p.draw = function () {
    r = p.random(100);
    p.fill(100, 30, 234, r);
    p.triangle(p.mouseX - 20, p.mouseY - 20, p.mouseX - 20, p.mouseY + height - 20, p.mouseX + width - 20, p.mouseY + height - 20);
  };
}

new p5(sketch3);

// line
function sketch4(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
    p.stroke(0);
    p.strokeWeight(2);
  };

  let width = 50, height = 50

  p.draw = function () {
    p.line(p.mouseX - p.random(30), p.mouseY + p.random(30), p.mouseX + height, p.mouseY + width);
  };
}

new p5(sketch4);

// cirlce
function sketch1(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  p.draw = function () {
    r = p.random(255); 
    g = p.random(255);
    b = p.random(255); 
    a = p.random(100,255);
    p.stroke(0);
    p.fill(r, g, b, a);
    p.circle(p.mouseX, p.mouseY, 60);
  };
}

new p5(sketch1);

// square
function sketch2(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.rectMode(p.CENTER);
    p.angleMode(p.DEGREES);
    p.background(255);
    p.fill(250, 128, 114, 150);
  };

  p.draw = function () {
    p.translate(p.mouseX, p.mouseY);
    p.rotate(angle);
    p.square(0, 0, 50);
    
    angle += 2;
  };
}

new p5(sketch2);

// square
function sketch1(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  p.draw = function () {
    r = p.random(255); 
    g = p.random(255);
    b = p.random(255); 
    a = p.random(100,255);
    p.stroke(0);
    p.fill(r, g, b, a);
    p.circle(p.mouseX, p.mouseY, 60);
  };
}

new p5(sketch1);

// square
function sketch2(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.rectMode(p.CENTER);
    p.angleMode(p.DEGREES);
    p.background(255);
    p.fill(250, 128, 114, 150);
  };

  p.draw = function () {
    p.translate(p.mouseX, p.mouseY);
    p.rotate(angle);
    p.square(0, 0, 50);
    
    angle += 2;
  };
}

new p5(sketch2);


// triangle
function sketch3(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
  };

  let width = 60, height = 60

  p.draw = function () {
    r = p.random(100);
    p.fill(100, 30, 234, r);
    p.triangle(p.mouseX - 20, p.mouseY - 20, p.mouseX - 20, p.mouseY + height - 20, p.mouseX + width - 20, p.mouseY + height - 20);
  };
}

new p5(sketch3);

// line
function sketch4(p) {
  p.setup = function () {
    p.createCanvas(500, 500);
    p.background(255);
    p.stroke(0);
    p.strokeWeight(2);
  };

  let width = 50, height = 50

  p.draw = function () {
    p.line(p.mouseX - p.random(30), p.mouseY + p.random(30), p.mouseX + height, p.mouseY + width);
  };

  p.keyPressed = function() {
  if (p.key === 's') {
    p.saveCanvas("line.png")
  }
}

}

new p5(sketch4);


