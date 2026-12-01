//// Convert each shape into a list of points called a RenderPath.
import gleam/float
import gleam/int
import gleam/list

import shape.{
  type Path, type Point, type Shape, Bezier, Circle, Colored, Line, Point, RegularPolygon,
  }

/// One path as canvas.mjs setDrawing consumes it (field by field): the
/// polyline, stroke colour/width, and the start and end times (in tenths of a second)
/// between which the reveal runs — so the renderer's clock needs no shape
/// knowledge.
pub type RenderPath {
  RenderPath(
    points: List(Point),
    thickness: Float,
    color: String,
    start: Float,
    end: Float,
  )
}
@external(javascript, "./canvas.mjs", "setDrawing")
pub fn set_drawing(path: List(RenderPath)) -> Nil

@external(javascript, "./canvas.mjs", "setSpeed")
pub fn set_speed(rate: Float) -> Nil

@external(javascript, "./canvas.mjs", "resetClock")
pub fn reset_clock() -> Nil

pub fn render_path(path: Path, default_color: String) -> RenderPath {
  let #(pts, final_color) = shape_points_and_color(path.shape, default_color)
  RenderPath(pts, path.thickness, final_color, path.start, path.end)
}
fn shape_points_and_color(
  s: Shape,
  color: String,
) -> #(List(Point), String) {
  case s {
    Line(a, b) -> #([a, b], color)
    Colored(inner, hue) -> {
      let clean_hue = { { hue % 360} + 360 } % 360
      let hsl = "hsl(" <> int.to_string(clean_hue) <> ", 85%, 65%)"
      shape_points_and_color(inner, hsl)
    }
    Circle(center, radius) -> #(polygon_points(center, radius, 64), color)
    RegularPolygon(center, radius, sides) -> #(
      polygon_points(center, radius, sides),
      color,
    )
    Bezier(p0, p1, p2) -> #(bezier_points(p0, p1, p2, 32), color)
  }
}
fn polygon_points(center: Point, radius: Float, sides: Int) -> List(Point) {
  let two_pi = 6.283185307179586
  let half_pi = 1.5707963267948966
  let n = int.to_float(sides)
  range(0, sides)
  |> list.map(fn(i) {
    let angle = { int.to_float(i) /. n} *. two_pi -. half_pi
    let x = center.x +. radius *. cos_rad(angle)
    let y = center.y +. radius *. sin_rad(angle)
    Point(x, y)
  })
}
fn bezier_points(p0: Point, p1: Point, p2: Point, steps: Int) -> List(Point) {
  let n = int.to_float(steps)
  range(0, steps)
  |> list.map(fn(i) {
    let t = int.to_float(i) /. n
    let u = 1.0 -. t
    let uu = u *. u
    let tt = t *. t
    let two_ut = 2.0 *. u *. t
    let x = uu *. p0.x +. two_ut *. p1.x +. tt *. p2.x
    let y = uu *. p0.y +. two_ut *. p1.y +. tt *. p2.y
    Point(x, y)
  })
}
fn normalize_angle(rad: Float) -> Float {
  let two_pi = 6.2833185307179586
  let pi = 3.141592653589793
  let turns = float.floor(rad /. two_pi) 
  let wrapped = rad -. turns *. two_pi
  case wrapped >. pi {
    True -> wrapped -. two_pi
    False -> wrapped
  }
}
fn sin_rad(rad: Float) -> Float {
  let x = normalize_angle(rad)
  let x2 = x *. x
  let x3 = x2 *. x
  let x5 = x3 *. x2
  let x7 = x5 *. x2
  let x9 = x7 *. x2
  x -. x3 /. 6.0 +. x5 /. 120.0 -. x7 /. 5040.0 +. x9 /. 362880.0
}
fn cos_rad(rad: Float) -> Float {
  let x = normalize_angle(rad)
  let x2 = x *. x
  let x4 = x2 *. x2
  let x6 = x4 *. x2
  let x8 = x6 *. x2
  1.0 -. x2 /. 2.0 +. x4 /. 24.0 -. x6 /. 720.0 +. x8 /. 40320.0
}
fn range(from: Int, to: Int) -> List(Int) {
  case from > to {
    True -> []
    False -> [from, ..range(from + 1, to)]
  }
}


