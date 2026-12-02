//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import { LibraryState } from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(current_name, drawings, source, code_open, error, shape_slider, speed) {
    super();
    this.current_name = current_name;
    this.drawings = drawings;
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
  }
}
export const Model$Model = (current_name, drawings, source, code_open, error, shape_slider, speed) =>
  new Model(current_name,
  drawings,
  source,
  code_open,
  error,
  shape_slider,
  speed);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$current_name = (value) => value.current_name;
export const Model$Model$0 = (value) => value.current_name;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$1 = (value) => value.drawings;
export const Model$Model$source = (value) => value.source;
export const Model$Model$2 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$3 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$4 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$5 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$6 = (value) => value.speed;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawings extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawings = ($0) => new SelectDrawings($0);
export const Msg$isSelectDrawings = (value) => value instanceof SelectDrawings;
export const Msg$SelectDrawings$0 = (value) => value[0];

export class ResetAnimation extends $CustomType {}
export const Msg$ResetAnimation$const = new ResetAnimation();
export const Msg$ResetAnimation = () => Msg$ResetAnimation$const;
export const Msg$isResetAnimation = (value) => value instanceof ResetAnimation;

export class TogglePlayPause extends $CustomType {}
export const Msg$TogglePlayPause$const = new TogglePlayPause();
export const Msg$TogglePlayPause = () => Msg$TogglePlayPause$const;
export const Msg$isTogglePlayPause = (value) =>
  value instanceof TogglePlayPause;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const palette = /* @__PURE__ */ listPrepend(
  "#89ddff",
  listPrepend(
    "#ffcb6b",
    listPrepend(
      "#c3e88d",
      listPrepend(
        "#f07178",
        listPrepend(
          "#c792ea",
          listPrepend("#82aaff", listPrepend("#f78c6c", $List$Empty$const)),
        ),
      ),
    ),
  ),
);

const starter_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const new_drawing_option = "__new__";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://saanvigunu.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function color_at(index) {
  let count = $list.length(palette);
  let target = remainderInt(index, count);
  let _pipe = palette;
  let _pipe$1 = $list.drop(_pipe, target);
  let _pipe$2 = $list.first(_pipe$1);
  return $result.unwrap(_pipe$2, "#89ddff");
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function evaluate_to_render_paths(shape_slider, source) {
  let $ = run_source(shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let rendered = $list.index_map(
      paths,
      (path, idx) => { return $render.render_path(path, color_at(idx)); },
    );
    return [new Ok(undefined), rendered];
  } else {
    let msg = $[0];
    return [new Error(msg), $List$Empty$const];
  }
}

function find_drawing(drawings, name) {
  let $ = $list.key_find(drawings, name);
  if ($ instanceof Ok) {
    let src = $[0];
    return src;
  } else {
    if (drawings instanceof $Empty) {
      return starter_code;
    } else {
      let src = drawings.head[1];
      return src;
    }
  }
}

export function init(_) {
  let lib = $data.load_library();
  let active_source = find_drawing(lib.drawings, lib.current_name);
  let initial_shape = 50;
  let initial_speed = 1.0;
  let $ = evaluate_to_render_paths(initial_shape, active_source);
  let err_state = $[0];
  let render_paths = $[1];
  return [
    new Model(
      lib.current_name,
      lib.drawings,
      active_source,
      true,
      err_state,
      initial_shape,
      initial_speed,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(active_source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => {
              $render.set_speed(initial_speed);
              $render.set_drawing(render_paths);
              return $render.reset_clock();
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function upsert_drawing(drawings, name, source) {
  if (drawings instanceof $Empty) {
    return listPrepend([name, source], $List$Empty$const);
  } else {
    let n = drawings.head[0];
    if (n === name) {
      let rest = drawings.tail;
      return listPrepend([name, source], rest);
    } else {
      let first = drawings.head;
      let rest$1 = drawings.tail;
      return listPrepend(first, upsert_drawing(rest$1, name, source));
    }
  }
}

function persist_effect(name, drawings) {
  return $effect.from(
    (_) => { return $data.save_library(new LibraryState(name, drawings)); },
  );
}

function draw_effect(paths, reset) {
  return $effect.from(
    (_) => {
      $render.set_drawing(paths);
      if (reset) {
        return $render.reset_clock();
      } else {
        return undefined;
      }
    },
  );
}

function parse_speed(raw, fallback) {
  let $ = $float.parse(raw);
  if ($ instanceof Ok) {
    let f = $[0];
    return f;
  } else {
    let $1 = $int.parse(raw);
    if ($1 instanceof Ok) {
      let i = $1[0];
      return $int.to_float(i);
    } else {
      return fallback;
    }
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let updated_drawings = upsert_drawing(
      model.drawings,
      model.current_name,
      text,
    );
    let $ = evaluate_to_render_paths(model.shape_slider, text);
    let err_state = $[0];
    let render_paths = $[1];
    return [
      new Model(
        model.current_name,
        updated_drawings,
        text,
        model.code_open,
        err_state,
        model.shape_slider,
        model.speed,
      ),
      $effect.batch(
        listPrepend(
          draw_effect(render_paths, false),
          listPrepend(
            persist_effect(model.current_name, updated_drawings),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let raw = msg[0];
    let _block;
    let _pipe = $int.parse(raw);
    _block = $result.unwrap(_pipe, model.shape_slider);
    let new_val = _block;
    let $ = evaluate_to_render_paths(new_val, model.source);
    let err_state = $[0];
    let render_paths = $[1];
    return [
      new Model(
        model.current_name,
        model.drawings,
        model.source,
        model.code_open,
        err_state,
        new_val,
        model.speed,
      ),
      draw_effect(render_paths, false),
    ];
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let new_speed = parse_speed(raw, model.speed);
    return [
      new Model(
        model.current_name,
        model.drawings,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        new_speed,
      ),
      $effect.from((_) => { return $render.set_speed(new_speed); }),
    ];
  } else if (msg instanceof SelectDrawings) {
    let choice = msg[0];
    let $ = choice === new_drawing_option;
    if ($) {
      let _block;
      let _pipe = $data.prompt_drawing_name();
      _block = $string.trim(_pipe);
      let raw_name = _block;
      let $1 = (raw_name === "") || (raw_name === new_drawing_option);
      if ($1) {
        return [model, $effect.none()];
      } else {
        let _block$1;
        let $2 = $list.key_find(model.drawings, raw_name);
        if ($2 instanceof Ok) {
          let src = $2[0];
          _block$1 = src;
        } else {
          _block$1 = starter_code;
        }
        let existing_or_new = _block$1;
        let updated_drawings = upsert_drawing(
          model.drawings,
          raw_name,
          existing_or_new,
        );
        let $3 = evaluate_to_render_paths(model.shape_slider, existing_or_new);
        let err_state = $3[0];
        let render_paths = $3[1];
        return [
          new Model(
            raw_name,
            updated_drawings,
            existing_or_new,
            model.code_open,
            err_state,
            model.shape_slider,
            model.speed,
          ),
          $effect.batch(
            listPrepend(
              $editor.mount(
                existing_or_new,
                (var0) => { return new SetCode(var0); },
              ),
              listPrepend(
                draw_effect(render_paths, true),
                listPrepend(
                  persist_effect(raw_name, updated_drawings),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
        ];
      }
    } else {
      let next_source = find_drawing(model.drawings, choice);
      let $1 = evaluate_to_render_paths(model.shape_slider, next_source);
      let err_state = $1[0];
      let render_paths = $1[1];
      return [
        new Model(
          choice,
          model.drawings,
          next_source,
          model.code_open,
          err_state,
          model.shape_slider,
          model.speed,
        ),
        $effect.batch(
          listPrepend(
            $editor.mount(next_source, (var0) => { return new SetCode(var0); }),
            listPrepend(
              draw_effect(render_paths, true),
              listPrepend(
                persist_effect(choice, model.drawings),
                $List$Empty$const,
              ),
            ),
          ),
        ),
      ];
    }
  } else if (msg instanceof ResetAnimation) {
    return [
      model,
      $effect.from(
        (_) => {
          let _block;
          let $ = model.speed === 0.0;
          if ($) {
            _block = 1.0;
          } else {
            _block = model.speed;
          }
          let resume_speed = _block;
          $render.set_speed(resume_speed);
          return $render.reset_clock();
        },
      ),
    ];
  } else if (msg instanceof TogglePlayPause) {
    let _block;
    let $ = model.speed === 0.0;
    if ($) {
      _block = 1.0;
    } else {
      _block = 0.0;
    }
    let next_speed = _block;
    return [
      new Model(
        model.current_name,
        model.drawings,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        next_speed,
      ),
      $effect.from((_) => { return $render.set_speed(next_speed); }),
    ];
  } else {
    return [
      new Model(
        model.current_name,
        model.drawings,
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
      ),
      $effect.none(),
    ];
  }
}

function view_error_banner(err) {
  if (err instanceof Ok) {
    return $element.none();
  } else {
    let msg = err[0];
    return $html.pre(
      toList([
        $attr.class$("output"),
        $attr.style("position", "absolute"),
        $attr.style("bottom", "12px"),
        $attr.style("left", "12px"),
        $attr.style("right", "12px"),
        $attr.style("max-height", "35%"),
        $attr.style("background", "rgba(35, 12, 18, 0.92)"),
        $attr.style("border", "1px solid #f07178"),
        $attr.style("border-radius", "6px"),
        $attr.style("color", "#ffb4b8"),
        $attr.style("z-index", "10"),
      ]),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_controls(model) {
  let drawing_options = $list.map(
    model.drawings,
    (entry) => {
      let name = entry[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend(
            $attr.selected(name === model.current_name),
            $List$Empty$const,
          ),
        ),
        name,
      );
    },
  );
  let all_options = $list.append(
    drawing_options,
    listPrepend(
      $html.option(
        listPrepend(
          $attr.value(new_drawing_option),
          listPrepend($attr.selected(false), $List$Empty$const),
        ),
        "+ New drawings...",
      ),
      $List$Empty$const,
    ),
  );
  let _block;
  let $ = model.speed === 0.0;
  if ($) {
    _block = "▶";
  } else {
    _block = "⏸";
  }
  let play_label = _block;
  return $html.div(
    toList([
      $attr.style("position", "absolute"),
      $attr.style("top", "12px"),
      $attr.style("right", "12px"),
      $attr.style("z-index", "10"),
      $attr.style("display", "flex"),
      $attr.style("flex-wrap", "wrap"),
      $attr.style("align-items", "center"),
      $attr.style("gap", "10px"),
      $attr.style("background", "rgba(15, 15, 30, 0.88)"),
      $attr.style("border", "1px solid #3a3a5e"),
      $attr.style("border-radius", "6px"),
      $attr.style("padding", "6px 10px"),
    ]),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $attr.value(model.current_name),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawings(var0); }),
              listPrepend(
                $attr.style("background", "#2a2a4a"),
                listPrepend(
                  $attr.style("color", "#d4c5a0"),
                  listPrepend(
                    $attr.style("border", "1px solid #4a4a8a"),
                    listPrepend(
                      $attr.style("border-radius", "4px"),
                      listPrepend(
                        $attr.style("padding", "4px 6px"),
                        listPrepend(
                          $attr.style("font-size", "13px"),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        all_options,
      ),
      listPrepend(
        $html.label(
          listPrepend(
            $attr.style("display", "inline-flex"),
            listPrepend(
              $attr.style("align-items", "center"),
              listPrepend(
                $attr.style("gap", "6px"),
                listPrepend($attr.style("font-size", "12px"), $List$Empty$const),
              ),
            ),
          ),
          listPrepend(
            $html.text("Shape: " + $int.to_string(model.shape_slider)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.min("0"),
                    listPrepend(
                      $attr.max("100"),
                      listPrepend(
                        $attr.value($int.to_string(model.shape_slider)),
                        listPrepend(
                          $attr.attribute("data-test-id", "shape-slider"),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetShapeSlider(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend(
              $attr.style("display", "inline-flex"),
              listPrepend(
                $attr.style("align-items", "center"),
                listPrepend(
                  $attr.style("gap", "6px"),
                  listPrepend(
                    $attr.style("font-size", "12px"),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.text(("Speed: " + $float.to_string(model.speed)) + "x"),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("-3"),
                      listPrepend(
                        $attr.max("3"),
                        listPrepend(
                          $attr.step("0.25"),
                          listPrepend(
                            $attr.value($float.to_string(model.speed)),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Play / Pause"),
                  listPrepend(
                    $event.on_click(Msg$TogglePlayPause$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text(play_label), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("title", "Restart animation"),
                    listPrepend(
                      $event.on_click(Msg$ResetAnimation$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("↺"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
          ),
          listPrepend(view_error_banner(model.error), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      511,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15279,
        end: 15328,
        pattern_start: 15290,
        pattern_end: 15295
      }
    )
  }
  return undefined;
}
