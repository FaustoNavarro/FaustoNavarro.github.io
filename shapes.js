//const grid_size = 16;
// import { gsap } from "gsap";
import Konva from "konva";


// label_pos is top or side  
export function create_ab(x, y, w, h, label, color = "black", rot = 0, label_pos = "top") {
  const ab = new Konva.Group({ x: x, y: y });
  const rect = new Konva.Rect({
    x: 0,
    y: 30,
    width: w,
    height: h,
    stroke: color,
    rotation: rot,
    cornerRadius: 4,
  });

  if (label_pos == "top") {
    const text = new Konva.Text({
      x: Math.floor(w / 2),
      y: 10,
      text: label,
      fontSize: 12,
      fontFamily: "Arial",
      fill: "black",
    });
    ab.add(rect, text)
  }
  if (label_pos == 'left') {
    text = new Konva.Text({
      x: Math.floor(h / 2),
      y: y,
      text: label,
      fontSize: 12,
      fontFamily: "Arial",
      fill: "black",
    });
    ab.add(rect, text)
  }

  return ab
}


export function create_morphism(x, y, width, height) {
  const morphism = new Konva.Layer({ x: x, y: y });
  console.log(x, y, width, height);
  console.trace();
  morphism.add(create_ab(0, 20, width, height, "A", "blue"));
  morphism.add(create_ab(width - Math.floor(width / 3), 20, width, height, "B", "red"));
  return morphism;
}

export function create_complex_term(h, w, f_size) {
  const term = new Konva.Group();
  for (let i = 0; i < f_size; i++) {
    term.add(new Konva.Rect({
      x: h * i,
      y: -h * i,
      width: w,
      height: h,
      stroke: "black",
    }))
  }
  return term;
}



export function create_spectral_sequence(x, y) {
  const w = 150;
  const h = 20;
  const f_size = 4;
  const spectral_sequence = new Konva.Layer({ x: x, y: y });
  const num_terms = 4;
  const first_term = create_complex_term(h, w, f_size);
  first_term.rotate(45);
  spectral_sequence.add(first_term);
  let next_term = first_term;
  for (let i = 0; i < num_terms - 1; i++) {
    spectral_sequence.add(new Konva.Circle({
      x: next_term.x(),
      y: next_term.y(),
      radius: 5,
      fill: 'red',
    }));
    next_term = first_term.clone();
    if (i % 2) {
      next_term.move({ x: (i + 1) / 2 * (w - h) * Math.sqrt(2) })

    } else {
      next_term.scaleX(-1);
      next_term.rotate(-45);
      next_term.move({ x: ((i / 2 + 1) * (w - h) + ((f_size - 1) * h)) * Math.sqrt(2) })
      next_term.rotate(-45);
    }

    spectral_sequence.add(next_term);
  }
  return spectral_sequence
}




