let spark = []; // Tablet edit 0409 1953
let numSparks = 2000;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB);
  background(230, 90, 30); // midnight blue
  makeSparks(); 
}

function draw() {
  push();
  translate(width/2, height);
  scale(1,-1);
  background(230, 90, 30); // midnight blue
  for(i = 0 ; i < spark.length ; i++) {
    spark[i].move(); 
    if (millis() > 10000) {
      spark[i].show();
    }
    }// end for spark
  pop();

  if (millis() < 10000) {
    fill(255);
    noStroke(); 
    textSize(32);
    textAlign(CENTER, CENTER);
    text("10 Seconds for System Settling...", width / 2, height / 2);
  } 
} // end draw()

function makeSparks() { 
  for(let i = 0; i < numSparks; i++) {
    spark.push(new Fireball(
      random(-3,3), // xpos
      0, // ypos
      random(10,20), // size
      random(60),// Hue range of red to yellow
      random([-8,8])));  // direc - speed
  } // end for numSparks
} // end makeSparks 

function mousePressed() {
  let fs = fullscreen();
  fullscreen(!fs); // toggles fullscreen mode
  }

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Fireball { 
 constructor (tempxpos, tempypos, tempsize, tempshade,  tempdirec) {
    this.xpos = tempxpos;
    this.ypos = tempypos;
    this.size = tempsize;
    this.shade = tempshade;
    this.direc = tempdirec;
    this.acoeff = random(140,220);
    this.hcoeff = random(250,350);
    this.kcoeff = random(400,800); // started at 180,220
    this.duration = random(0.2, 0.45)
 } // end properties

 move() {
   this.xpos += this.direc;
   // REGENERATE WHEN ARC COMPLETE
   if(this.xpos >= width * this.duration || 
      this.xpos <= -width * this.duration) { 
         this.xpos = random(-5,5);
      }
    } //  end move()
  
  show() {
    strokeWeight(this.size);
    stroke(this.shade);
    point(this.xpos,this.ypos);

 // tail effect
      for(let i = 9; i > 1; i--) {
        strokeWeight(this.size * (i/20)); // shrink size
        stroke(color(this.shade, 255-25*(10-i), 255-25*(10-i),i/5));  //fade color
        point(this.xpos - Math.sign(this.direc)*(10-i), 
            ((abs(this.xpos - Math.sign(this.direc)*(10-i))-this.hcoeff)**2)/(-this.acoeff) + this.kcoeff);
        } // end for i
 
  } // end show()  
} // end class Fireball