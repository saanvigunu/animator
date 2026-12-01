//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Bezier, Circle, Colored, Line, Point, RegularPolygon } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

function range(from, to) {
  let $ = from > to;
  if ($) {
    return $List$Empty$const;
  } else {
    return listPrepend(from, range(from + 1, to));
  }
}

function bezier_points(p0, p1, p2, steps) {
  let n = $int.to_float(steps);
  let _pipe = range(0, steps);
  return $list.map(
    _pipe,
    (i) => {
      let t = divideFloat($int.to_float(i), n);
      let u = 1.0 - t;
      let uu = u * u;
      let tt = t * t;
      let two_ut = (2.0 * u) * t;
      let x = ((uu * p0.x) + (two_ut * p1.x)) + (tt * p2.x);
      let y = ((uu * p0.y) + (two_ut * p1.y)) + (tt * p2.y);
      return new Point(x, y);
    },
  );
}

function normalize_angle(rad) {
  let two_pi = 6.283318530717959;
  let pi = 3.141592653589793;
  let turns = $float.floor(divideFloat(rad, two_pi));
  let wrapped = rad - (turns * two_pi);
  let $ = wrapped > pi;
  if ($) {
    return wrapped - two_pi;
  } else {
    return wrapped;
  }
}

function sin_rad(rad) {
  let x = normalize_angle(rad);
  let x2 = x * x;
  let x3 = x2 * x;
  let x5 = x3 * x2;
  let x7 = x5 * x2;
  let x9 = x7 * x2;
  return (((x - (x3 / 6.0)) + (x5 / 120.0)) - (x7 / 5040.0)) + (x9 / 362880.0);
}

function cos_rad(rad) {
  let x = normalize_angle(rad);
  let x2 = x * x;
  let x4 = x2 * x2;
  let x6 = x4 * x2;
  let x8 = x6 * x2;
  return (((1.0 - (x2 / 2.0)) + (x4 / 24.0)) - (x6 / 720.0)) + (x8 / 40320.0);
}

function polygon_points(center, radius, sides) {
  let two_pi = 6.283185307179586;
  let half_pi = 1.5707963267948966;
  let n = $int.to_float(sides);
  let _pipe = range(0, sides);
  return $list.map(
    _pipe,
    (i) => {
      let angle = ((divideFloat($int.to_float(i), n)) * two_pi) - half_pi;
      let x = center.x + (radius * cos_rad(angle));
      let y = center.y + (radius * sin_rad(angle));
      return new Point(x, y);
    },
  );
}

function shape_points_and_color(loop$s, loop$color) {
  while (true) {
    let s = loop$s;
    let color = loop$color;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), color];
    } else if (s instanceof Circle) {
      let center = s.center;
      let radius = s.radius;
      return [polygon_points(center, radius, 64), color];
    } else if (s instanceof RegularPolygon) {
      let center = s.center;
      let radius = s.radius;
      let sides = s.sides;
      return [polygon_points(center, radius, sides), color];
    } else if (s instanceof Bezier) {
      let p0 = s.p0;
      let p1 = s.p1;
      let p2 = s.p2;
      return [bezier_points(p0, p1, p2, 32), color];
    } else {
      let inner = s.inner;
      let hue = s.hue;
      let clean_hue = ((hue % 360) + 360) % 360;
      let hsl = ("hsl(" + $int.to_string(clean_hue)) + ", 85%, 65%)";
      loop$s = inner;
      loop$color = hsl;
    }
  }
}

export function render_path(path, default_color) {
  let $ = shape_points_and_color(path.shape, default_color);
  let pts = $[0];
  let final_color = $[1];
  return new RenderPath(pts, path.thickness, final_color, path.start, path.end);
}
