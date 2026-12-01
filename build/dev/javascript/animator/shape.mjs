//# sourceMappingURL=shape.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Circle extends $CustomType {
  constructor(center, radius) {
    super();
    this.center = center;
    this.radius = radius;
  }
}
export const Shape$Circle = (center, radius) => new Circle(center, radius);
export const Shape$isCircle = (value) => value instanceof Circle;
export const Shape$Circle$center = (value) => value.center;
export const Shape$Circle$0 = (value) => value.center;
export const Shape$Circle$radius = (value) => value.radius;
export const Shape$Circle$1 = (value) => value.radius;

export class RegularPolygon extends $CustomType {
  constructor(center, radius, sides) {
    super();
    this.center = center;
    this.radius = radius;
    this.sides = sides;
  }
}
export const Shape$RegularPolygon = (center, radius, sides) =>
  new RegularPolygon(center, radius, sides);
export const Shape$isRegularPolygon = (value) =>
  value instanceof RegularPolygon;
export const Shape$RegularPolygon$center = (value) => value.center;
export const Shape$RegularPolygon$0 = (value) => value.center;
export const Shape$RegularPolygon$radius = (value) => value.radius;
export const Shape$RegularPolygon$1 = (value) => value.radius;
export const Shape$RegularPolygon$sides = (value) => value.sides;
export const Shape$RegularPolygon$2 = (value) => value.sides;

export class Bezier extends $CustomType {
  constructor(p0, p1, p2) {
    super();
    this.p0 = p0;
    this.p1 = p1;
    this.p2 = p2;
  }
}
export const Shape$Bezier = (p0, p1, p2) => new Bezier(p0, p1, p2);
export const Shape$isBezier = (value) => value instanceof Bezier;
export const Shape$Bezier$p0 = (value) => value.p0;
export const Shape$Bezier$0 = (value) => value.p0;
export const Shape$Bezier$p1 = (value) => value.p1;
export const Shape$Bezier$1 = (value) => value.p1;
export const Shape$Bezier$p2 = (value) => value.p2;
export const Shape$Bezier$2 = (value) => value.p2;

export class Colored extends $CustomType {
  constructor(inner, hue) {
    super();
    this.inner = inner;
    this.hue = hue;
  }
}
export const Shape$Colored = (inner, hue) => new Colored(inner, hue);
export const Shape$isColored = (value) => value instanceof Colored;
export const Shape$Colored$inner = (value) => value.inner;
export const Shape$Colored$0 = (value) => value.inner;
export const Shape$Colored$hue = (value) => value.hue;
export const Shape$Colored$1 = (value) => value.hue;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
