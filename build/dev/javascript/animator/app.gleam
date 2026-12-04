//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element, none}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code =
  "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Int,
    drawings: List(data.Drawing),
    selected: String,
    drawing_color: String,
    background_color: String,
    glow: Bool,
    mirror: Bool,
  )
}

pub type Msg {
  SetCode(String)
  ToggleCode
  SetShapeSlider(String)
  SetSpeed(String)
  SelectDrawing(String)
  SetDrawingColor(String)
  SetBackgroundColor(String)
  ToggleGlow
  ToggleMirror
  SetTheme(String)
  ResetStyle
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let #(drawings, selected) = data.load()
  let source = case list.find(drawings, fn(d) { d.name == selected }) {
    Ok(d) -> d.source
    Error(_) -> default_code
  }
  #(
    Model(
      source: source,
      code_open: True,
      output: "",
      shape_slider: 10,
      speed: 1,
      drawings: drawings,
      selected: selected,
      drawing_color: "#000000",
      background_color: "#ffffff",
      glow: False,
      mirror: False,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(source, SetCode),
      effect.from(fn(dispatch) { dispatch(SetCode(source)) }),
      effect.from(fn(_dispatch) { render.set_speed(1.0) }),
    ]),
  )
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

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    SetDrawingColor(color) ->
      update(Model(..model, drawing_color: color), SetCode(model.source))

    SetBackgroundColor(color) -> #(
      Model(..model, background_color: color),
      effect.none(),
    )

    ToggleGlow -> #(Model(..model, glow: !model.glow), effect.none())

    ToggleMirror -> #(Model(..model, mirror: !model.mirror), effect.none())

    ResetStyle ->
      update(
        Model(
          ..model,
          drawing_color: "#000000",
          background_color: "#ffffff",
          glow: False,
          mirror: False,
        ),
        SetCode(model.source),
      )

    SetTheme(theme) -> {
      let styled_model = case theme {
        "neon" ->
          Model(
            ..model,
            drawing_color: "#00ffcc",
            background_color: "#101020",
            glow: True,
            mirror: False,
          )
        "ocean" ->
          Model(
            ..model,
            drawing_color: "#38bdf8",
            background_color: "#082f49",
            glow: False,
            mirror: False,
          )
        "sunset" ->
          Model(
            ..model,
            drawing_color: "#fb7185",
            background_color: "#431407",
            glow: True,
            mirror: False,
          )
        _ ->
          Model(
            ..model,
            drawing_color: "#000000",
            background_color: "#ffffff",
            glow: False,
            mirror: False,
          )
      }
      update(styled_model, SetCode(model.source))
    }
    SelectDrawing(name) -> {
      case list.find(model.drawings, fn(d) { d.name == name }) {
        Ok(d) -> {
          let _ = data.save(model.drawings, name)
          let #(new_model, effect1) =
            update(Model(..model, selected: name), SetCode(d.source))
          #(
            new_model,
            effect.batch([
              effect1,
              editor.mount(d.source, SetCode),
            ]),
          )
        }
        Error(_) -> #(model, effect.none())
      }
    }
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    SetCode(text) -> {
      let drawings =
        list.map(model.drawings, fn(d) {
          case d.name == model.selected {
            True -> data.Drawing(..d, source: text)
            False -> d
          }
        })
      let _ = data.save(drawings, model.selected)
      let model = Model(..model, drawings: drawings)
      case run_source(model.shape_slider, text) {
        // Parsed and evaluated: show the result.
        Ok(paths) -> {
          let rendered_paths =
            list.map(paths, fn(path) {
              render.render_path(path, model.drawing_color)
            })

          #(
            Model(..model, output: string.inspect(paths), source: text),
            effect.from(fn(_dispatch) { render.set_drawing(rendered_paths) }),
          )
        }
        // Broken (parse or evaluation): show the error.
        Error(msg) -> #(
          Model(..model, output: msg, source: text),
          effect.none(),
        )
      }
    }
    SetShapeSlider(value) -> {
      let slider = int.parse(value) |> result.unwrap(model.shape_slider)
      update(Model(..model, shape_slider: slider), SetCode(model.source))
    }

    SetSpeed(value) -> {
      let speed = int.parse(value) |> result.unwrap(model.speed)

      #(
        Model(..model, speed: speed),
        effect.from(fn(_dispatch) { render.set_speed(int.to_float(speed)) }),
      )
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
    html.select(
      [
        attr.attribute("data-test-id", "drawing-select"),
        event.on_change(SelectDrawing),
      ],
      list.map(model.drawings, fn(d) {
        html.option(
          [attr.value(d.name), attr.selected(d.name == model.selected)],
          d.name,
        )
      }),
    ),

    html.input([
      attr.type_("range"),
      attr.min("0"),
      attr.max("100"),
      attr.value(int.to_string(model.shape_slider)),
      attr.attribute("data-test-id", "shape-slider"),
      event.on_input(SetShapeSlider),
    ]),

    html.input([
      attr.type_("range"),
      attr.min("-5"),
      attr.max("5"),
      attr.value(int.to_string(model.speed)),
      attr.attribute("data-test-id", "speed-slider"),
      event.on_input(SetSpeed),
    ]),
    html.div([], [
      html.text("Drawing color: "),
      html.input([
        attr.type_("color"),
        attr.value(model.drawing_color),
        event.on_input(SetDrawingColor),
      ]),

      html.text("Background: "),
      html.input([
        attr.type_("color"),
        attr.value(model.background_color),
        event.on_input(SetBackgroundColor),
      ]),

      html.button([event.on_click(ToggleGlow)], [html.text("Toggle Glow")]),

      html.button([event.on_click(ToggleMirror)], [html.text("Toggle Mirror")]),

      html.button([event.on_click(SetTheme("neon"))], [html.text("Neon")]),

      html.button([event.on_click(SetTheme("ocean"))], [html.text("Ocean")]),

      html.button([event.on_click(SetTheme("sunset"))], [html.text("Sunset")]),

      html.button([event.on_click(ResetStyle)], [html.text("Reset Style")]),
    ]),

    html.canvas([
      attr.id("animation-canvas"),
      attr.class("canvas"),
      attr.attribute(
        "style",
        "background-color:"
          <> model.background_color
          <> ";"
          <> case model.glow {
          True ->
            "filter:drop-shadow(0px 0px 8px " <> model.drawing_color <> ");"
          False -> "filter:none;"
        }
          <> case model.mirror {
          True -> "transform:scaleX(-1);"
          False -> "transform:none;"
        },
      ),
    ]),
    html.pre([attr.class("output")], [html.text(model.output)]),
  ])
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> none()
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
