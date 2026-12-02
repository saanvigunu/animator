//// Animator -- an application for program-generated drawings.

import builtins
import data.{LibraryState}
import drawing
import editor
import errors
import gleam/result
import gleam/string
import gleam/int
import gleam/float
import gleam/list
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://saanvigunu.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1OwkqOypWsqs3DWM8jnT2bNdfxZpjWQ-P/view"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False
const new_drawing_option = "__new__"
const starter_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

const palette = [
  "#89ddff",
  "#ffcb6b",
  "#c3e88d",
  "#f07178",
  "#c792ea",
  "#82aaff",
  "#f78c6c",



]

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // Saved library of #(name, source) pairs and the active drawing name.
    current_name: String,
    drawings: List(#(String, String)),
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Current parse/runtime error message, if any.
    error: Result(Nil, String),
    // Control panel state.
    shape_slider: Int,
    speed: Float,
    
  )
}

pub type Msg {
  SetCode(String)
  SetShapeSlider(String)
  SetSpeed(String)
  SelectDrawings(String)
  ResetAnimation
  TogglePlayPause

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let lib = data.load_library()
  let active_source = find_drawing(lib.drawings, lib.current_name)
  let initial_shape = 50
  let initial_speed = 1.0
  let #(err_state, render_paths) = evaluate_to_render_paths(initial_shape, active_source)
  #(
    Model(
      current_name: lib.current_name,
      drawings: lib.drawings,
      source: active_source,
      code_open: True,
      error: err_state,
      shape_slider: initial_shape,
      speed: initial_speed,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(active_source, SetCode),
      effect.from(fn(dispatch) { 
        render.set_speed(initial_speed)
        render.set_drawing(render_paths)
        render.reset_clock()
        }),
    ]),
  )
}

fn find_drawing(drawings: List(#(String, String)), name: String) -> String {
  case list.key_find(drawings, name) {
    Ok(src) -> src
    Error(Nil) ->
      case drawings {
        [#(_, src), ..] -> src
        [] -> starter_code
      }
  }
}

fn upsert_drawing(
  drawings: List(#(String, String)),
  name: String,
  source: String,
) -> List(#(String, String)) {
  case drawings {
    [] -> [#(name, source)]
    [#(n, _), ..rest] if n == name -> [#(name, source), ..rest]
    [first, ..rest] -> [first, ..upsert_drawing(rest, name, source)]
  }
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

fn color_at(index: Int) -> String {
  let count = list.length(palette)
  let target = index % count
  palette
  |> list.drop(target)
  |> list.first
  |> result.unwrap("#89ddff")
}

fn evaluate_to_render_paths(
  shape_slider: Int,
  source: String,
) -> #(Result(Nil, String), List(render.RenderPath)) {
  case run_source(shape_slider, source) {
    Ok(paths) -> {
      let rendered =
        list.index_map(paths, fn(path, idx) {
          render.render_path(path, color_at(idx))
        })
      #(Ok(Nil), rendered)
    }
    Error(msg) -> #(Error(msg), [])
  }
}

fn persist_effect(name: String, drawings: List(#(String, String))) -> Effect(Msg) {
  effect.from(fn(_dispath) {
    data.save_library(LibraryState(current_name: name, drawings: drawings))
  })
}
fn draw_effect(
  paths: List(render.RenderPath),
  reset: Bool,
) -> Effect(Msg) {
  effect.from(fn(_dispath) {
    render.set_drawing(paths)
    case reset {
      True -> render.reset_clock()
      False -> Nil
    }
  })
}
// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let updated_drawings = 
        upsert_drawing(model.drawings, model.current_name, text)
      let #(err_state, render_paths) =
        evaluate_to_render_paths(model.shape_slider, text)
      #(
        Model(
          ..model,
          source: text,
          drawings: updated_drawings,
          error: err_state,
        ),
        effect.batch([
          draw_effect(render_paths, False),
          persist_effect(model.current_name, updated_drawings),
        ])
      )

    }

    SetShapeSlider(raw) -> {
      let new_val = int.parse(raw) |> result.unwrap(model.shape_slider)
      let #(err_state, render_paths) = 
        evaluate_to_render_paths(new_val, model.source)
        #(
          Model(..model, shape_slider: new_val, error: err_state),
          draw_effect(render_paths, False),
        )
    }
    SetSpeed(raw) -> {
      let new_speed = parse_speed(raw, model.speed)
      #(
        Model(..model, speed: new_speed),
        effect.from(fn(_dispatch){ render.set_speed(new_speed) }),
      )
    }
    TogglePlayPause -> {
      let next_speed = case model.speed == 0.0 {
        True -> 1.0
        False -> 0.0
      }
      #(
        Model(..model, speed: next_speed),
        effect.from(fn(_dispatch) { render.set_speed(next_speed)})
      )
    }
    ResetAnimation -> #(
      model,
      effect.from(fn(_dispatch) {
        let resume_speed = case model.speed == 0.0 {
          True -> 1.0
          False -> model.speed
        }
        render.set_speed(resume_speed)
        render.reset_clock()
      })
    )
    SelectDrawings(choice) ->
      case choice == new_drawing_option {
        True -> {
          let raw_name = data.prompt_drawing_name() |> string.trim
          case raw_name == "" || raw_name == new_drawing_option {
            True -> #(model, effect.none())
            False -> {
              let existing_or_new = case list.key_find(model.drawings, raw_name) {
                Ok(src) -> src
                Error(Nil) -> starter_code
              }
              let updated_drawings = 
                upsert_drawing(model.drawings, raw_name, existing_or_new)
              let #(err_state, render_paths) =
                evaluate_to_render_paths(model.shape_slider, existing_or_new)
              #(
                Model(
                  ..model,
                  current_name: raw_name,
                  drawings: updated_drawings,
                  source: existing_or_new,
                  error: err_state,
                ),
                effect.batch([
                  editor.mount(existing_or_new, SetCode),
                  draw_effect(render_paths, True),
                  persist_effect(raw_name, updated_drawings),
                ]),
              )
            }
          }        
      }
      False -> {
        let next_source = find_drawing(model.drawings, choice)
        let #(err_state, render_paths) =
          evaluate_to_render_paths(model.shape_slider, next_source)
          #(
            Model(
              ..model,
              current_name: choice,
              source: next_source,
              error: err_state
            ),
            effect.batch ([
              editor.mount(next_source, SetCode),
              draw_effect(render_paths, True),
              persist_effect(choice, model.drawings),
            ]),
          )
      }
      }
  }
}

fn parse_speed(raw: String, fallback: Float) -> Float {
  case float.parse(raw) {
    Ok(f) -> f
    Error(Nil) ->
      case int.parse(raw) {
        Ok(i) -> int.to_float(i)
        Error(Nil) -> fallback
      }
      
  }
}


// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    view_controls(model),
    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
    ]),
    view_error_banner(model.error),
  ])
}
fn view_controls(model: Model) -> Element(Msg) {
  let drawing_options =
    list.map(model.drawings, fn(entry) {
      let #(name, _) = entry
      html.option(
        [attr.value(name), attr.selected(name == model.current_name)],
        name,
      )
    })
  let all_options =
    list.append(drawing_options, [
      html.option(
        [attr.value(new_drawing_option), attr.selected(False)],
        "+ New drawings...",
      ),
    ])
  let play_label = case model.speed == 0.0 {
    True -> "▶"
    False -> "⏸"
  }
  html.div(
    [
    attr.style("position", "absolute"),
    attr.style("top", "12px"),
    attr.style("right", "12px"),
    attr.style("z-index", "10"),
    attr.style("display", "flex"),
    attr.style("flex-wrap", "wrap"),
    attr.style("align-items", "center"),
    attr.style("gap", "10px"),
    attr.style("background", "rgba(15, 15, 30, 0.88)"),
    attr.style("border", "1px solid #3a3a5e"),
    attr.style("border-radius", "6px"),
    attr.style("padding", "6px 10px"),
    ],
    [
      // Drawing Library dropdown(problem11)
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          attr.value(model.current_name),
          event.on_change(SelectDrawings),
          attr.style("background", "#2a2a4a"),
          attr.style("color", "#d4c5a0"),
          attr.style("border", "1px solid #4a4a8a"),
          attr.style("border-radius", "4px"),
          attr.style("padding", "4px 6px"),
          attr.style("font-size", "13px"),
        ],
        all_options,
      ),
      // Shape slider (problem 10)
      html.label(
        [
          attr.style("display", "inline-flex"),
          attr.style("align-items", "center"),
          attr.style("gap", "6px"),
          attr.style("font-size", "12px"),
        ],
        [
          html.text("Shape: " <> int.to_string(model.shape_slider)),
          html.input([
            attr.type_("range"),
            attr.min("0"),
            attr.max("100"),
            attr.value(int.to_string(model.shape_slider)),
            attr.attribute("data-test-id", "shape-slider"),
            event.on_input(SetShapeSlider),
          ]),
        ],
      ),
      // speed slider(probelm 10)
      html.label(
        [
          attr.style("display", "inline-flex"),
          attr.style("align-items", "center"),
          attr.style("gap", "6px"),
          attr.style("font-size", "12px"),
        ],
        [
          html.text("Speed: " <> float.to_string(model.speed) <> "x"),
          html.input([
            attr.type_("range"),
            attr.min("-3"),
            attr.max("3"),
            attr.step("0.25"),
            attr.value(float.to_string(model.speed)),
            attr.attribute("data-test-id", "speed-slider"),
            event.on_input(SetSpeed),
          ]),
        ],
      ),
      // playback Helpers
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Play / Pause"),
          event.on_click(TogglePlayPause),
        ],
        [html.text(play_label)],
      ),
      html.button(
        [
          attr.class("icon-btn"),
          attr.attribute("title", "Restart animation"),
          event.on_click(ResetAnimation),
        ],
        [html.text("↺")],

      ),
    ],
  )
}

fn view_error_banner(err: Result(Nil, String)) -> Element(Msg) {
  case err {
    Ok(Nil) -> element.none()
    Error(msg) ->
      html.pre(
        [
          attr.class("output"),
          attr.style("position", "absolute"),
          attr.style("bottom", "12px"),
          attr.style("left", "12px"),
          attr.style("right", "12px"),
          attr.style("max-height", "35%"),
          attr.style("background", "rgba(35, 12, 18, 0.92)"),
          attr.style("border", "1px solid #f07178"),
          attr.style("border-radius", "6px"),
          attr.style("color", "#ffb4b8"),
          attr.style("z-index", "10"),

        ],
        [html.text(msg)],
      )
  }
}
// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
