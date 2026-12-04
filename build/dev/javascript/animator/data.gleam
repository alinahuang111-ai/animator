//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import gleam/list

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

import examples
import gleam/dynamic/decode
import gleam/json

pub type Drawing {
  Drawing(name: String, source: String)
}

fn pair_decoder() {
  decode.then(decode.list(decode.string), fn(items) {
    case items {
      [a, b] -> decode.success(#(a, b))
      _ -> decode.failure(#("", ""), "Expected two strings")
    }
  })
}

fn library_decoder() {
    decode.then(decode.list(decode.dynamic), fn(items) {
        case items {
            [drawings, selected] ->
              case decode.run(drawings, decode.list(pair_decoder())) {
                Ok(ds) ->
                  case decode.run(selected, decode.string) {
                    Ok(s) -> decode.success(#(ds, s))
                    Error(_) -> decode.failure(#([], ""), "Invalid drawings")
                            }
      _ -> decode.failure(#([], ""), "Invalid library")
                  }
                _ -> decode.failure(#([], ""), "Invalid library")
              }
        })
}

pub fn load() -> #(List(Drawing), String) {
  case storage_get("animator-library") {
    Ok(saved) -> {
      case json.parse(saved, library_decoder()) {
        Ok(#(drawings, selected)) -> #(
          list.map(drawings, fn(d) {
            let #(name, source) = d
            Drawing(name, source)
          }),
          selected,
        )
        Error(_) -> defaults()
      }
    }
    Error(_) -> defaults()
  }
}

fn defaults() -> #(List(Drawing), String) {
  let drawings =
    list.map(examples.all, fn(d) {
      let #(name, source) = d
      Drawing(name, source)
    })
  #(drawings, "fan")
}

pub fn save(drawings: List(Drawing), selected: String) -> Nil {
  let pairs = list.map(drawings, fn(d) { #(d.name, d.source) })
  let encoded =
    json.to_string(
      json.array(
        [
          json.array(
            list.map(pairs, fn(p) {
              let #(name, source) = p
              json.array([json.string(name), json.string(source)], fn(x) { x })
            }),
            fn(x) { x },
          ),
          json.string(selected),
        ],
        fn(x) { x },
      ),
    )
  storage_set("animator-library", encoded)
}
