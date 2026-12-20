// The constructor initializes instance properties
export class grid {
  constructor(canvas, x_range, y_range) {
    this.canvas = canvas;
    this.offset = 30;
    this.x_grid_size = (canvas.width - 2 * this.offset) / x_range;
    this.y_grid_size = (canvas.height - 2 * this.offset) / y_range;
    this.x_range = x_range;
    this.y_range = y_range;

    const ctx = this.canvas.getContext("2d");
    ctx.translate(this.offset, this.offset);
    ctx.scale(this.x_grid_size, this.y_grid_size);

    ctx.lineWidth = 1 / Math.max(this.x_grid_size, this.y_grid_size);
  }

  resize_grid(dpi, x_size, y_size) {
    // update canvas
    this.canvas.width = x_size * dpi;
    this.canvas.height = y_size * dpi;

    // Set visual CSS layout constraints
    this.canvas.style.width = x_size * dpi + "px";
    this.canvas.style.height = y_size * dpi + "px";

    // update grid size
    this.x_grid_size = (this.canvas.width - 2 * this.offset) / this.x_range;
    this.y_grid_size = (this.canvas.height - 2 * this.offset) / this.y_range;

    const ctx = this.canvas.getContext("2d");
    //ctx.translate(this.offset, 0);
    ctx.translate(this.offset, this.offset);
    ctx.scale(this.x_grid_size, this.y_grid_size);
    ctx.lineWidth = 1 / Math.max(this.x_grid_size, this.y_grid_size);
  }

  // An instance method
  x_coord(x) {
    return this.offset + x * this.x_grid_size;
  }

  y_coord(y) {
    return this.offset + (this.y_range - y) * this.y_grid_size;
  }

  draw_grid() {
    const ctx = this.canvas.getContext("2d");

    ctx.beginPath();
    // draw vertical lines
    // ctx.lineWidth = 10;
    // ctx.moveTo(0, 0);
    // ctx.lineTo(0, this.canvas.height);
    // this.draw_line([0, 0], [0, this.y_range], 5);
    // ctx.stroke();
    for (let s = 0; s <= this.x_range; s++) {
      ctx.moveTo(s, 0);
      ctx.lineTo(s, this.y_range);

      //      this.draw_line([s, 0], [s, this.y_range]);
    }
    ctx.stroke();
    // draw horizontal lines
    ctx.beginPath();
    for (let s = 0; s <= this.y_range; s++) {
      ctx.moveTo(0, s);
      ctx.lineTo(this.x_range, s);

      // this.draw_line([0, s], [this.x_range, s]);
    }
    ctx.stroke();
  }

  draw_line(start, end, thickness = 1) {
    const ctx = this.canvas.getContext("2d");
    ctx.lineWidth = thickness / Math.max(this.x_grid_size, this.y_grid_size);
    ctx.beginPath();
    ctx.moveTo(start[0], start[1]);
    ctx.lineTo(end[0], end[1]);
    ctx.stroke();
    ctx.lineWidth = 1 / Math.max(this.x_grid_size, this.y_grid_size);
  }
}
