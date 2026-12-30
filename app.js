//const grid_size = 16;
// import { gsap } from "gsap";
import Konva from "konva";
import { create_morphism, create_spectral_sequence } from './shapes.js';



// Create a stage (container for all layers)
// gsap.to(".box", {
//   duration: 3,
//   rotation: 360,
//   scale: 2,
// });
// Create a stage (container for all layers)
//
const sceneWidth = 1000;
const sceneHeight = 250;

const stages = [];
// morphisms are of size 200
const morphism = create_morphism(300, 0, 200, 100);

const stage_morphism = new Konva.Stage({
  container: "container1",
  width: sceneWidth,
  height: sceneHeight,
});
stage_morphism.add(morphism);
stages.push(stage_morphism);

const ss = create_spectral_sequence(300, 30);
const stage_ss = new Konva.Stage({
  container: "container2",
  width: sceneWidth,
  height: sceneHeight,
})
stage_ss.add(ss);
stages.push(stage_ss);

function fitStageIntoParentContainer(stage) {
  let container = stage.container(); // Make the container take up the full width
  container.style.width = '100%';

  // Get current container width
  const containerWidth = container.offsetWidth;

  // Calculate scale based on virtual width vs actual width
  const scale = containerWidth / sceneWidth;

  // Set stage dimensions and scale
  stage.width(sceneWidth * scale);
  stage.height(sceneHeight * scale);
  stage.scale({ x: scale, y: scale });
}


for (const stage of stages) {
  fitStageIntoParentContainer(stage);
  window.addEventListener('resize', fitStageIntoParentContainer.bind(null, stage));
}
// fitStageIntoParentContainer();
// window.addEventListener('resize', fitStageIntoParentContainer);


// Adapt the stage on window resize
//




