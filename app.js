//const grid_size = 16;
// import { gsap } from "gsap";
import Konva from "konva";

// Create a stage (container for all layers)
const stage = new Konva.Stage({
  container: "container",
  width: 500,
  height: 400,
});

// Create a layer
const layer = new Konva.Layer();
stage.add(layer);

// Create a draggable rectangle

const rect2 = new Konva.Rect({
  x: 120,
  y: 50,
  width: 100,
  height: 80,
  stroke: "blue",
  cornerRadius: 4,
});

const rect = new Konva.Rect({
  x: 50,
  y: 50,
  width: 100,
  height: 80,
  stroke: "red",
  cornerRadius: 4,
});

const line = new Konva.Line({
  points: [50, 50, 100, 25, 150, 50],
  stroke: "red",
  lineCap: "round",
  lineJoin: "round",
});

const text = new Konva.Text({
  x: 95,
  y: 10,
  text: "A",
  fontSize: 12,
  fontFamily: "Arial",
  fill: "black",
});

const line2 = new Konva.Line({
  points: [150, 50, 200, 25, 250, 50],
  stroke: "blue",
  lineCap: "round",
  lineJoin: "round",
});

const text2 = new Konva.Text({
  x: 195,
  y: 10,
  text: "B",
  fontSize: 12,
  fontFamily: "Arial",
  fill: "black",
});

layer.add(line2);
layer.add(text2);
layer.add(text);
layer.add(line);
layer.add(rect2);
layer.add(rect);

// gsap.to(".box", {
//   duration: 3,
//   rotation: 360,
//   scale: 2,
// });
