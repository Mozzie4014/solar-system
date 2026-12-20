const version = "1.2.0";
let bodies = [];
let renderScale = 200;
const steps = 1000;
const dt = 0.01; // time step in earth years per frame (~0.73 days/frame)
const G = 4 * Math.PI * Math.PI; // ~39.4784 AU^3 / (M_sun * yr^2)
let assets = {};
const imgSize = 0.5;
let dragOffsetX = 0
let dragOffsetY = 0
const maxZoom = 300
const minZoom = 20
const maxDistance = 40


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

        this.velX += dx * forceOverMass * (dt / steps);
        this.velY += dy * forceOverMass * (dt / steps);
      }
    }
  }

  update2() {
    this.posX += this.velX * (dt / steps);
    this.posY += this.velY * (dt / steps);
  }

  display() {
    push();
    noStroke();
    fill(this.col);
    //circle(this.posX * renderScale, this.posY * renderScale, this.radiusPx);
    if (assets[this.name]) {
      translate(this.posX * renderScale, this.posY * renderScale);
      image(
        assets[this.name].img,
        0,
        0,
        assets[this.name].correctionSize *imgSize * renderScale,
        assets[this.name].correctionSize *imgSize * renderScale
      );
    }
    pop();
  }
}

async function load_assets() {
  assets["Sun"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/sun.png"
    ),
    correctionSize:1
  };

  assets["Mercury"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/mercury.png"
    ),
    correctionSize: 0.9
  };
  assets["Venus"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/venus.png"
    ),
    correctionSize: 0.9
  };
  assets["Earth"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/earth.png"
    ),
    correctionSize: 1.4
  };
  assets["Mars"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/mars.png"
    ),
    correctionSize: 1.2
  };
  assets["Jupiter"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/jupiter.png"
    ),
    correctionSize: 1
  };
  assets["Saturn"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/saturn.png"
    ),
    correctionSize: 1.8
  };
  assets["Uranus"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/uranus.png"
    ),
    correctionSize: 1.9
  };
  assets["Neptune"] = {
    img: await loadImage(
      "https://mozzie4014.github.io/solar-system/assets/neptune.png"
    ),
    correctionSize: 1.4
  };
  //assets [""] = await loadImage("https://mozzie4014.github.io/solar-system/assets/.png")
}

function setup() {
  load_assets();
  createCanvas(windowWidth, windowHeight);
  describe("A 2D gravitational simulation of the solar system.");

  // srguments: posX (AU), posY (AU), velX (AU/yr), velY (AU/yr), mass (solar Masses), name, visualDiameter, color
  bodies.push(new body(0, 0, 0, 0.00368, 1.0, "Sun", 14, "#FDB813"));
  bodies.push(
    new body(0.307499, 0, 0, -12.4413, 1.66012e-7, "Mercury", 3, "#B5B5B5")
  );
  bodies.push(
    new body(0.718434, 0, 0, -7.43793, 2.44786e-6, "Venus", 4, "#E6C27A")
  );
  bodies.push(
    new body(0.983291, 0, 0, -6.38906, 3.0035e-6, "Earth", 4, "#4B9CD3")
  );
  bodies.push(
    new body(1.381367, 0, 0, -5.59004, 3.22716e-7, "Mars", 3, "#E27B58")
  );
  bodies.push(
    new body(4.949905, 0, 0, -2.89233, 9.54603e-4, "Jupiter", 8, "#D8CA9D")
  );
  bodies.push(
    new body(9.041183, 0, 0, -2.14784, 2.85818e-4, "Saturn", 7, "#EAD6B8")
  );
  bodies.push(
    new body(18.340119, 0, 0, -1.50032, 4.36567e-5, "Uranus", 5, "#A6D8DE")
  );
  bodies.push(
    new body(29.730209, 0, 0, -1.15883, 5.15034e-5, "Neptune", 5, "#5B7FDE")
  );
}

function mouseWheel(event) {
  renderScale -= (event.delta / 100) * (renderScale / 10);
  renderScale = constrain(renderScale, minZoom, maxZoom)
  background(20);
}

function draw() {
  background(20);
  stroke(20,200,20)
  text(version, 10, 10);
  
  // renderScale += 0.001
  translate(width / 2 + dragOffsetX, height / 2 + dragOffsetY);
  render_grid()
  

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
  
  
}

function render_grid() {
  let gridCellSize = 1;
  let rs = gridCellSize * renderScale;

  strokeWeight(1);
  noFill();
  stroke(255, 50);

  
  let minWorldX = (-width / 2 - dragOffsetX) / rs;
  let maxWorldX = (width / 2 - dragOffsetX) / rs;
  let minWorldY = (-height / 2 - dragOffsetY) / rs;
  let maxWorldY = (height / 2 - dragOffsetY) / rs;

  let startX = Math.floor(minWorldX);
  let endX = Math.ceil(maxWorldX);
  let startY = Math.floor(minWorldY);
  let endY = Math.ceil(maxWorldY);

  for (let x = startX; x < endX; x++) {
    for (let y = startY; y < endY; y++) {
      square(x * rs, y * rs, rs);
    }
  }
}

function mousePressed() {
 // noLoop();
}

function mouseDragged(event) {
  dragOffsetX += event.movementX;
  dragOffsetY += event.movementY;

   dragOffsetX = constrain( dragOffsetX, -maxDistance * renderScale, maxDistance * renderScale)
    dragOffsetY = constrain( dragOffsetY, -maxDistance * renderScale, maxDistance * renderScale)
}
