// Draw the desktop's small icons on integer pixel grids and export crisp retina PNGs.
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const output = name => fileURLToPath(new URL(`../public/scene/desktop/${name}.png`, import.meta.url));
const palette = {
  ink: "263431", deep: "405650", shadow: "678076", sage: "93aba0",
  light: "cbd9d2", clay: "d5a993", cream: "fff4e4", paper: "f1e3d7",
  warm: "e6bb8d", amber: "b18357", brown: "805d48", blue: "6d8a96",
  sky: "b8d0d9", white: "ffffff", rust: "a8745f", type: "36594d",
  typeLight: "608072", moss: "7b998b", pine: "425e53", mist: "c4d6cb",
};
const colors = Object.fromEntries(Object.entries(palette).map(([name, value]) =>
  [name, [0,2,4].map(i => parseInt(value.slice(i, i + 2), 16))]));

class Sprite {
  constructor(w, h) {
    this.width = w;
    this.height = h;
    this.buffer = Buffer.alloc(w * h * 4);
  }
  rect(x, y, w, h, color) {
    for (let j = Math.max(0,y); j < Math.min(this.height,y+h); j++) {
      for (let i = Math.max(0,x); i < Math.min(this.width,x+w); i++) {
        const at = (j * this.width + i) * 4;
        this.buffer.set(colors[color], at);
        this.buffer[at + 3] = 255;
      }
    }
  }
  // A stepped corner keeps the tiny silhouette legible at its 24–40 px display size.
  box(x, y, w, h, edge, fill) {
    this.rect(x+1,y,w-2,h,edge);
    this.rect(x,y+1,w,h-2,edge);
    this.rect(x+1,y+1,w-2,h-2,fill);
  }
  polygon(points, color) {
    for (let y = 0; y < this.height; y++) {
      const intersections = [];
      for (let i = 0; i < points.length; i++) {
        const [x0,y0] = points[i], [x1,y1] = points[(i+1) % points.length];
        if ((y0 <= y+.5 && y+.5 < y1) || (y1 <= y+.5 && y+.5 < y0)) {
          intersections.push(x0 + (y+.5-y0)*(x1-x0)/(y1-y0));
        }
      }
      intersections.sort((a,b)=>a-b);
      for (let i = 0; i+1 < intersections.length; i += 2) {
        const x = Math.ceil(intersections[i]-.5);
        this.rect(x,y,Math.ceil(intersections[i+1]-.5)-x,1,color);
      }
    }
  }
  save(name, scale=8) {
    return sharp(this.buffer, { raw: { width: this.width, height: this.height, channels: 4 } })
      .resize(this.width*scale, this.height*scale, {kernel:"nearest"}).png({palette:true}).toFile(output(name));
  }
}

function folder(project) {
  const s = new Sprite(30, 24);
  s.box(1,2,13,14,"deep","amber"); s.rect(3,3,8,1,"cream");
  s.box(1,5,27,17,"deep","amber"); s.rect(3,6,23,1,"warm");
  s.polygon([[4,10],[6,8],[29,8],[30,10],[27,21],[25,23],[3,23],[1,21]],"deep");
  s.polygon([[5,10],[7,9],[28,9],[28,11],[26,20],[24,21],[3,21]],project?"sky":"warm");
  s.rect(7,9,20,1,project?"white":"cream"); s.rect(5,11,1,3,project?"white":"cream");
  s.rect(4,20,22,1,project?"blue":"amber");
  return s;
}

function monitor() {
  const s = new Sprite(28,26);
  s.box(10,17,8,6,"deep","sage"); s.box(5,22,18,3,"deep","light");
  s.box(1,1,26,20,"deep","sage"); s.rect(3,2,22,1,"white"); s.rect(2,3,1,14,"light");
  s.box(3,3,22,15,"shadow","blue");
  s.rect(4,4,20,1,"sage"); s.rect(4,5,1,11,"sage");
  s.rect(4,18,13,1,"light"); s.rect(21,18,2,1,"cream");
  return s;
}

function camera() {
  const s = new Sprite(29,23);
  s.box(2,4,7,5,"deep","shadow"); s.box(10,1,11,8,"deep","light");
  s.rect(12,2,7,1,"cream"); s.box(0,6,29,16,"deep","sage");
  s.rect(2,7,24,1,"white"); s.rect(2,11,25,8,"shadow");
  s.rect(2,19,24,1,"light"); s.box(3,9,5,4,"ink","paper");
  s.box(11,8,12,12,"deep","clay"); s.box(13,10,8,8,"shadow","blue");
  s.box(14,11,6,6,"deep","ink"); s.rect(15,11,2,2,"sky");
  s.rect(24,8,2,1,"paper");
  return s;
}

function about() {
  const s = new Sprite(25,24);
  s.polygon([[8,13],[17,13],[21,15],[23,18],[24,21],[24,23],[0,23],[0,21],[2,17],[5,15]],"pine");
  s.polygon([[8,13],[16,13],[20,15],[22,18],[23,21],[1,21],[3,17],[6,15]],"moss");
  s.rect(8,13,8,1,"mist");
  s.polygon([[10,0],[15,0],[18,3],[18,7],[16,10],[14,11],[10,11],[7,8],[7,3]],"pine");
  s.polygon([[10,0],[14,0],[17,3],[17,7],[15,9],[10,9],[8,7],[8,3]],"moss");
  s.rect(10,0,4,1,"mist");
  return s;
}

function skills() {
  const s = new Sprite(30,22);
  for (const [x,y] of [[1,16],[8,12],[15,7],[22,1]]) {
    s.rect(x,y,5,21-y,"pine"); s.rect(x,y,4,20-y,"moss");
    s.rect(x,y,4,1,"mist");
  }
  return s;
}

function contact() {
  const s = new Sprite(29,21);
  s.box(0,1,29,19,"deep","clay"); s.rect(2,2,24,1,"white");
  s.polygon([[2,17],[10,9],[13,11],[5,18],[2,18]],"rust");
  s.polygon([[18,9],[27,16],[27,18],[24,18],[16,11]],"rust");
  s.polygon([[1,3],[27,3],[26,6],[15,14],[12,14],[1,6]],"shadow");
  s.polygon([[2,3],[26,3],[15,11],[12,11]],"moss");
  s.rect(2,18,24,1,"rust");
  return s;
}

function resume() {
  const s = new Sprite(20,24);
  s.polygon([[2,1],[13,1],[19,7],[19,22],[17,24],[2,24],[0,22],[0,3]],"deep");
  s.polygon([[2,2],[12,2],[17,7],[17,21],[16,22],[2,22]],"paper");
  s.rect(2,2,9,1,"white"); s.rect(2,3,1,16,"white");
  s.polygon([[12,2],[18,8],[12,8]],"amber");
  s.rect(5,7,4,3,"rust"); s.rect(5,12,9,1,"shadow"); s.rect(5,15,9,1,"sage"); s.rect(5,18,6,1,"sage");
  return s;
}

function gamepad() {
  const s = new Sprite(36,24);
  s.box(6,1,8,5,"deep","sage"); s.box(23,1,8,5,"deep","sage");
  s.polygon([[7,3],[29,3],[32,6],[34,12],[36,19],[34,23],[30,23],[24,17],[12,17],[6,23],[2,23],[0,20],[2,11],[4,6]],"deep");
  s.polygon([[8,4],[28,4],[31,7],[33,13],[34,19],[33,21],[30,21],[24,15],[11,15],[5,21],[2,20],[3,14],[5,7]],"clay");
  s.rect(8,4,20,1,"mist"); s.rect(5,8,1,4,"mist");
  s.rect(10,15,15,1,"rust"); s.rect(6,9,7,3,"ink"); s.rect(8,7,3,7,"ink");
  s.rect(27,7,2,2,"ink"); s.rect(29,9,2,2,"ink");
  s.rect(25,9,2,2,"ink"); s.rect(27,11,2,2,"ink");
  s.rect(16,5,7,1,"deep"); s.box(16,10,5,4,"deep","blue");
  return s;
}

function basketball() {
  const s = new Sprite(24,24);
  s.polygon([[8,0],[16,0],[22,5],[24,10],[24,14],[22,19],[16,24],[8,24],[2,19],[0,14],[0,10],[2,5]],"deep");
  s.polygon([[8,2],[16,2],[20,5],[22,10],[22,14],[20,19],[16,22],[8,22],[4,19],[2,14],[2,10],[4,5]],"warm");
  s.polygon([[7,3],[12,2],[8,5],[5,9],[4,13],[2,13],[2,10],[4,6]],"cream");
  s.rect(2,11,20,2,"brown");
  s.rect(11,2,2,20,"brown");
  s.polygon([[4,5],[6,4],[9,8],[10,12],[9,16],[6,20],[4,19],[7,15],[8,12],[7,9]],"brown");
  s.polygon([[20,5],[18,4],[15,8],[14,12],[15,16],[18,20],[20,19],[17,15],[16,12],[17,9]],"brown");
  return s;
}

function musicNote() {
  const s = new Sprite(26,24);
  s.polygon([[8,5],[25,0],[25,17],[22,21],[15,21],[13,19],[13,16],[16,13],[21,13],[21,6],[12,9],[12,20],[9,24],[3,24],[0,22],[0,19],[3,16],[8,16]],"deep");
  s.polygon([[9,6],[24,2],[24,17],[21,20],[16,20],[14,18],[15,16],[17,14],[22,14],[22,5],[11,8],[11,20],[8,23],[3,23],[1,21],[2,19],[4,17],[9,17]],"clay");
  s.polygon([[9,6],[24,2],[24,3],[9,7]],"white");
  s.rect(4,17,4,1,"mist");
  s.rect(17,14,4,1,"mist");
  return s;
}

// The block display lettering is hand drawn so it has no font dependency or blur.
const letters = {
  A:["0011100","0111110","1100011","1100011","1111111","1111111","1100011","1100011","1100011"],
  B:["1111100","1111110","1100011","1100011","1111110","1100011","1100011","1111110","1111100"],
  I:["11111","11111","01110","01110","01110","01110","01110","11111","11111"],
  J:["0011111","0011111","0000011","0000011","0000011","1100011","1100011","0111110","0011100"],
  K:["1100011","1100110","1101100","1111000","1110000","1111000","1101100","1100110","1100011"],
  N:["1100011","1110011","1110011","1111011","1101011","1101111","1100111","1100111","1100011"],
  P:["1111100","1111110","1100011","1100011","1111110","1111100","1100000","1100000","1100000"],
  R:["1111100","1111110","1100011","1100011","1111110","1111100","1101100","1100110","1100011"],
  S:["0111110","1111111","1100000","1100000","0111110","0000011","0000011","1111111","0111110"],
  T:["1111111","1111111","0011100","0011100","0011100","0011100","0011100","0011100","0011100"],
  U:["1100011","1100011","1100011","1100011","1100011","1100011","1100011","0111110","0011100"],
  " ":Array(9).fill("0000"),
  W:["110000011","110000011","110000011","110000011","110010011","110111011","111111111","011101110","001000100"],
  E:["1111111","1111111","1100000","1100000","1111110","1100000","1100000","1111111","1111111"],
  L:["1100000","1100000","1100000","1100000","1100000","1100000","1100000","1111111","1111111"],
  C:["0011110","0111111","1100011","1100000","1100000","1100000","1100011","0111111","0011110"],
  O:["0011100","0111110","1100011","1100011","1100011","1100011","1100011","0111110","0011100"],
  M:["110000011","111000111","111101111","110111011","110010011","110000011","110000011","110000011","110000011"],
  "!":["11","11","11","11","11","11","00","11","11"],
};
function displayText(text, width = [...text].reduce((sum, letter) => sum + 3 * (letters[letter][0].length + 2), 0) - 2) {
  const s = new Sprite(width,29);
  let left = 1;
  for (const letter of text) {
    const glyph = letters[letter];
    for (const [dx,dy,color] of [[1,2,"deep"],[0,1,"pine"],[0,0,"type"]]) {
      glyph.forEach((row,y) => [...row].forEach((bit,x) => {
        if (bit !== "1") return;
        s.rect(left+x*3+dx,y*3+dy,3,3,color);
        if (dy === 0 && glyph[y-1]?.[x] !== "1") s.rect(left+x*3,y*3,3,1,"typeLight");
      }));
    }
    left += 3 * (glyph[0].length + 2);
  }
  return s;
}

if (process.argv.includes("--portfolio")) {
  await Promise.all([["about", "ABOUT ME"], ["projects", "PROJECTS"], ["skills", "SKILLS"], ["contact", "CONTACT"]]
    .map(([name, title]) => displayText(title).save(`title-${name}`, 3)));
} else {
  await Promise.all([
    ["folder",folder(false)], ["projects",folder(true)], ["monitor",monitor()], ["photos",camera()],
    ["about",about()], ["skills",skills()], ["contact",contact()], ["resume",resume()], ["controller",gamepad()],
    ["sports",basketball()], ["music",musicNote()],
  ].map(([name,sprite]) => sprite.save(name)));
  await displayText("WELCOME!", 212).save("welcome", 6);
}
