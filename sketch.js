const version = "1.0.1"
let bodies = [];
let renderScale = 10; 
const steps = 1000;     
const dt = 0.01;      // time step in earth years per frame (~0.73 days/frame)
const G = 4 * Math.PI * Math.PI; // ~39.4784 AU^3 / (M_sun * yr^2)

class body {
  constructor(posX, posY, velX, velY, mass, name, radiusPx, col) {
    this.posX = posX;
    this.posY = posY;
    this.velX = velX;
    this.velY = velY;
    this.mass = mass;
    this.name = name;
    this.radiusPx = radiusPx; // not the real planet size cause cant see
    this.col = col;
  }

  

  update1() {
    for (let i = 0; i < bodies.length; i++) {
      let other = bodies[i];
      if (other !== this) {
        let dx = other.posX - this.posX;
        let dy = other.posY - this.posY;
        let distSq = dx * dx + dy * dy + 1e-9; // Tiny softening factor in AU^2
        let forceOverMass = (G * other.mass) / (distSq * Math.sqrt(distSq));

        this.velX += (dx * forceOverMass) * (dt / steps);
        this.velY += (dy * forceOverMass) * (dt / steps);
      }
    }
  }

  update2() {
    this.posX += this.velX * (dt / steps);
    this.posY += this.velY * (dt / steps);
  }

  display() {
    noStroke();
    fill(this.col);
    circle(this.posX * renderScale, this.posY * renderScale, this.radiusPx);
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  describe("A 2D gravitational simulation of the solar system.");

  // srguments: posX (AU), posY (AU), velX (AU/yr), velY (AU/yr), mass (solar Masses), name, visualDiameter, color
  bodies.push(new body(0,         0, 0,  0.00368, 1.0,         "Sun",     14, "#FDB813"));
  bodies.push(new body(0.307499,  0, 0, -12.4413, 1.66012e-7,  "Mercury", 3,  "#B5B5B5"));
  bodies.push(new body(0.718434,  0, 0, -7.43793, 2.44786e-6,  "Venus",   4,  "#E6C27A"));
  bodies.push(new body(0.983291,  0, 0, -6.38906, 3.00350e-6,  "Earth",   4,  "#4B9CD3"));
  bodies.push(new body(1.381367,  0, 0, -5.59004, 3.22716e-7,  "Mars",    3,  "#E27B58"));
  bodies.push(new body(4.949905,  0, 0, -2.89233, 9.54603e-4,  "Jupiter", 8,  "#D8CA9D"));
  bodies.push(new body(9.041183,  0, 0, -2.14784, 2.85818e-4,  "Saturn",  7,  "#EAD6B8"));
  bodies.push(new body(18.340119, 0, 0, -1.50032, 4.36567e-5,  "Uranus",  5,  "#A6D8DE"));
  bodies.push(new body(29.730209, 0, 0, -1.15883, 5.15034e-5,  "Neptune", 5,  "#5B7FDE"));
}

function mouseWheel(event) {
  renderScale-= event.delta / 100
  background(20)
}

function draw() {
  background(20, 20);
 // renderScale += 0.001
  translate(width/2, height/2);

  for (let stepsThisFrame = 0; stepsThisFrame < steps; stepsThisFrame++) {
    for (let i = 0; i < bodies.length; i++) {
      bodies[i].update1();
    }
    for (let i = 0; i < bodies.length; i++) {
      bodies[i].update2();
    }
  }

  for (let i = 0; i < bodies.length; i++) {
    bodies[i].display();
  }
  translate(-width/2,- height/2);
  text(version, 10, 10)
}
