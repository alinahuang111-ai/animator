//# sourceMappingURL=app.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import { none } from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawings, selected, drawing_color, background_color, glow, mirror) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.selected = selected;
    this.drawing_color = drawing_color;
    this.background_color = background_color;
    this.glow = glow;
    this.mirror = mirror;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawings, selected, drawing_color, background_color, glow, mirror) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawings,
  selected,
  drawing_color,
  background_color,
  glow,
  mirror);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$selected = (value) => value.selected;
export const Model$Model$6 = (value) => value.selected;
export const Model$Model$drawing_color = (value) => value.drawing_color;
export const Model$Model$7 = (value) => value.drawing_color;
export const Model$Model$background_color = (value) => value.background_color;
export const Model$Model$8 = (value) => value.background_color;
export const Model$Model$glow = (value) => value.glow;
export const Model$Model$9 = (value) => value.glow;
export const Model$Model$mirror = (value) => value.mirror;
export const Model$Model$10 = (value) => value.mirror;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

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

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetDrawingColor extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetDrawingColor = ($0) => new SetDrawingColor($0);
export const Msg$isSetDrawingColor = (value) =>
  value instanceof SetDrawingColor;
export const Msg$SetDrawingColor$0 = (value) => value[0];

export class SetBackgroundColor extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetBackgroundColor = ($0) => new SetBackgroundColor($0);
export const Msg$isSetBackgroundColor = (value) =>
  value instanceof SetBackgroundColor;
export const Msg$SetBackgroundColor$0 = (value) => value[0];

export class ToggleGlow extends $CustomType {}
export const Msg$ToggleGlow$const = new ToggleGlow();
export const Msg$ToggleGlow = () => Msg$ToggleGlow$const;
export const Msg$isToggleGlow = (value) => value instanceof ToggleGlow;

export class ToggleMirror extends $CustomType {}
export const Msg$ToggleMirror$const = new ToggleMirror();
export const Msg$ToggleMirror = () => Msg$ToggleMirror$const;
export const Msg$isToggleMirror = (value) => value instanceof ToggleMirror;

export class SetTheme extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetTheme = ($0) => new SetTheme($0);
export const Msg$isSetTheme = (value) => value instanceof SetTheme;
export const Msg$SetTheme$0 = (value) => value[0];

export class ResetStyle extends $CustomType {}
export const Msg$ResetStyle$const = new ResetStyle();
export const Msg$ResetStyle = () => Msg$ResetStyle$const;
export const Msg$isResetStyle = (value) => value instanceof ResetStyle;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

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

export function init(_) {
  let $ = $data.load();
  let drawings = $[0];
  let selected = $[1];
  let _block;
  let $1 = $list.find(drawings, (d) => { return d.name === selected; });
  if ($1 instanceof Ok) {
    let d = $1[0];
    _block = d.source;
  } else {
    _block = default_code;
  }
  let source = _block;
  return [
    new Model(
      source,
      true,
      "",
      10,
      1,
      drawings,
      selected,
      "#000000",
      "#ffffff",
      false,
      false,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((dispatch) => { return dispatch(new SetCode(source)); }),
          listPrepend(
            $effect.from((_) => { return $render.set_speed(1.0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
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

export function update(loop$model, loop$msg) {
  while (true) {
    let model = loop$model;
    let msg = loop$msg;
    if (msg instanceof SetCode) {
      let text = msg[0];
      let drawings = $list.map(
        model.drawings,
        (d) => {
          let $ = d.name === model.selected;
          if ($) {
            return new $data.Drawing(d.name, text);
          } else {
            return d;
          }
        },
      );
      let $ = $data.save(drawings, model.selected);
      
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        drawings,
        model.selected,
        model.drawing_color,
        model.background_color,
        model.glow,
        model.mirror,
      );
      let $1 = run_source(model$1.shape_slider, text);
      if ($1 instanceof Ok) {
        let paths = $1[0];
        let rendered_paths = $list.map(
          paths,
          (path) => { return $render.render_path(path, model$1.drawing_color); },
        );
        return [
          new Model(
            text,
            model$1.code_open,
            $string.inspect(paths),
            model$1.shape_slider,
            model$1.speed,
            model$1.drawings,
            model$1.selected,
            model$1.drawing_color,
            model$1.background_color,
            model$1.glow,
            model$1.mirror,
          ),
          $effect.from((_) => { return $render.set_drawing(rendered_paths); }),
        ];
      } else {
        let msg$1 = $1[0];
        return [
          new Model(
            text,
            model$1.code_open,
            msg$1,
            model$1.shape_slider,
            model$1.speed,
            model$1.drawings,
            model$1.selected,
            model$1.drawing_color,
            model$1.background_color,
            model$1.glow,
            model$1.mirror,
          ),
          $effect.none(),
        ];
      }
    } else if (msg instanceof ToggleCode) {
      return [
        new Model(
          model.source,
          !model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.drawing_color,
          model.background_color,
          model.glow,
          model.mirror,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof SetShapeSlider) {
      let value = msg[0];
      let _block;
      let _pipe = $int.parse(value);
      _block = $result.unwrap(_pipe, model.shape_slider);
      let slider = _block;
      loop$model = new Model(
        model.source,
        model.code_open,
        model.output,
        slider,
        model.speed,
        model.drawings,
        model.selected,
        model.drawing_color,
        model.background_color,
        model.glow,
        model.mirror,
      );
      loop$msg = new SetCode(model.source);
    } else if (msg instanceof SetSpeed) {
      let value = msg[0];
      let _block;
      let _pipe = $int.parse(value);
      _block = $result.unwrap(_pipe, model.speed);
      let speed = _block;
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          speed,
          model.drawings,
          model.selected,
          model.drawing_color,
          model.background_color,
          model.glow,
          model.mirror,
        ),
        $effect.from((_) => { return $render.set_speed($int.to_float(speed)); }),
      ];
    } else if (msg instanceof SelectDrawing) {
      let name = msg[0];
      let $ = $list.find(model.drawings, (d) => { return d.name === name; });
      if ($ instanceof Ok) {
        let d = $[0];
        let $1 = $data.save(model.drawings, name);
        
        let $2 = update(
          new Model(
            model.source,
            model.code_open,
            model.output,
            model.shape_slider,
            model.speed,
            model.drawings,
            name,
            model.drawing_color,
            model.background_color,
            model.glow,
            model.mirror,
          ),
          new SetCode(d.source),
        );
        let new_model = $2[0];
        let effect1 = $2[1];
        return [
          new_model,
          $effect.batch(
            listPrepend(
              effect1,
              listPrepend(
                $editor.mount(d.source, (var0) => { return new SetCode(var0); }),
                $List$Empty$const,
              ),
            ),
          ),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else if (msg instanceof SetDrawingColor) {
      let color = msg[0];
      loop$model = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        color,
        model.background_color,
        model.glow,
        model.mirror,
      );
      loop$msg = new SetCode(model.source);
    } else if (msg instanceof SetBackgroundColor) {
      let color = msg[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.drawing_color,
          color,
          model.glow,
          model.mirror,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof ToggleGlow) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.drawing_color,
          model.background_color,
          !model.glow,
          model.mirror,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof ToggleMirror) {
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          model.drawing_color,
          model.background_color,
          model.glow,
          !model.mirror,
        ),
        $effect.none(),
      ];
    } else if (msg instanceof SetTheme) {
      let theme = msg[0];
      let _block;
      if (theme === "neon") {
        _block = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          "#00ffcc",
          "#101020",
          true,
          false,
        );
      } else if (theme === "ocean") {
        _block = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          "#38bdf8",
          "#082f49",
          false,
          false,
        );
      } else if (theme === "sunset") {
        _block = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          "#fb7185",
          "#431407",
          true,
          false,
        );
      } else {
        _block = new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.selected,
          "#000000",
          "#ffffff",
          false,
          false,
        );
      }
      let styled_model = _block;
      loop$model = styled_model;
      loop$msg = new SetCode(model.source);
    } else {
      loop$model = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.selected,
        "#000000",
        "#ffffff",
        false,
        false,
      );
      loop$msg = new SetCode(model.source);
    }
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return none();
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
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
          $list.map(
            model.drawings,
            (d) => {
              return $html.option(
                listPrepend(
                  $attr.value(d.name),
                  listPrepend(
                    $attr.selected(d.name === model.selected),
                    $List$Empty$const,
                  ),
                ),
                d.name,
              );
            },
          ),
        ),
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
          listPrepend(
            $html.input(
              listPrepend(
                $attr.type_("range"),
                listPrepend(
                  $attr.min("-5"),
                  listPrepend(
                    $attr.max("5"),
                    listPrepend(
                      $attr.value($int.to_string(model.speed)),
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
            listPrepend(
              $html.div(
                $List$Empty$const,
                listPrepend(
                  $html.text("Drawing color: "),
                  listPrepend(
                    $html.input(
                      listPrepend(
                        $attr.type_("color"),
                        listPrepend(
                          $attr.value(model.drawing_color),
                          listPrepend(
                            $event.on_input(
                              (var0) => { return new SetDrawingColor(var0); },
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.text("Background: "),
                      listPrepend(
                        $html.input(
                          listPrepend(
                            $attr.type_("color"),
                            listPrepend(
                              $attr.value(model.background_color),
                              listPrepend(
                                $event.on_input(
                                  (var0) => {
                                    return new SetBackgroundColor(var0);
                                  },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                        listPrepend(
                          $html.button(
                            listPrepend(
                              $event.on_click(Msg$ToggleGlow$const),
                              $List$Empty$const,
                            ),
                            listPrepend(
                              $html.text("Toggle Glow"),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $event.on_click(Msg$ToggleMirror$const),
                                $List$Empty$const,
                              ),
                              listPrepend(
                                $html.text("Toggle Mirror"),
                                $List$Empty$const,
                              ),
                            ),
                            listPrepend(
                              $html.button(
                                listPrepend(
                                  $event.on_click(new SetTheme("neon")),
                                  $List$Empty$const,
                                ),
                                listPrepend(
                                  $html.text("Neon"),
                                  $List$Empty$const,
                                ),
                              ),
                              listPrepend(
                                $html.button(
                                  listPrepend(
                                    $event.on_click(new SetTheme("ocean")),
                                    $List$Empty$const,
                                  ),
                                  listPrepend(
                                    $html.text("Ocean"),
                                    $List$Empty$const,
                                  ),
                                ),
                                listPrepend(
                                  $html.button(
                                    listPrepend(
                                      $event.on_click(new SetTheme("sunset")),
                                      $List$Empty$const,
                                    ),
                                    listPrepend(
                                      $html.text("Sunset"),
                                      $List$Empty$const,
                                    ),
                                  ),
                                  listPrepend(
                                    $html.button(
                                      listPrepend(
                                        $event.on_click(Msg$ResetStyle$const),
                                        $List$Empty$const,
                                      ),
                                      listPrepend(
                                        $html.text("Reset Style"),
                                        $List$Empty$const,
                                      ),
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
                  ),
                ),
              ),
              listPrepend(
                $html.canvas(
                  listPrepend(
                    $attr.id("animation-canvas"),
                    listPrepend(
                      $attr.class$("canvas"),
                      listPrepend(
                        $attr.attribute(
                          "style",
                          ((("background-color:" + model.background_color) + ";") + (() => {
                            let $ = model.glow;
                            if ($) {
                              return ("filter:drop-shadow(0px 0px 8px " + model.drawing_color) + ");";
                            } else {
                              return "filter:none;";
                            }
                          })()) + (() => {
                            let $ = model.mirror;
                            if ($) {
                              return "transform:scaleX(-1);";
                            } else {
                              return "transform:none;";
                            }
                          })(),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.pre(
                    listPrepend($attr.class$("output"), $List$Empty$const),
                    listPrepend($html.text(model.output), $List$Empty$const),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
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
      372,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 11258,
        end: 11307,
        pattern_start: 11269,
        pattern_end: 11274
      }
    )
  }
  return undefined;
}
