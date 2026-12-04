//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Drawing extends $CustomType {
  constructor(name, source) {
    super();
    this.name = name;
    this.source = source;
  }
}
export const Drawing$Drawing = (name, source) => new Drawing(name, source);
export const Drawing$isDrawing = (value) => value instanceof Drawing;
export const Drawing$Drawing$name = (value) => value.name;
export const Drawing$Drawing$0 = (value) => value.name;
export const Drawing$Drawing$source = (value) => value.source;
export const Drawing$Drawing$1 = (value) => value.source;

function pair_decoder() {
  return $decode.then$(
    $decode.list($decode.string),
    (items) => {
      if (items instanceof $Empty) {
        return $decode.failure(["", ""], "Expected two strings");
      } else {
        let $ = items.tail;
        if ($ instanceof $Empty) {
          return $decode.failure(["", ""], "Expected two strings");
        } else if ($.tail instanceof $Empty) {
          let a = items.head;
          let b = $.head;
          return $decode.success([a, b]);
        } else {
          return $decode.failure(["", ""], "Expected two strings");
        }
      }
    },
  );
}

function library_decoder() {
  return $decode.then$(
    $decode.list($decode.dynamic),
    (items) => {
      if (items instanceof $Empty) {
        return $decode.failure([$List$Empty$const, ""], "Invalid library");
      } else {
        let $ = items.tail;
        if ($ instanceof $Empty) {
          return $decode.failure([$List$Empty$const, ""], "Invalid library");
        } else if ($.tail instanceof $Empty) {
          let drawings = items.head;
          let selected = $.head;
          let $1 = $decode.run(drawings, $decode.list(pair_decoder()));
          if ($1 instanceof Ok) {
            let ds = $1[0];
            let $2 = $decode.run(selected, $decode.string);
            if ($2 instanceof Ok) {
              let s = $2[0];
              return $decode.success([ds, s]);
            } else {
              return $decode.failure(
                [$List$Empty$const, ""],
                "Invalid drawings",
              );
            }
          } else {
            return $decode.failure([$List$Empty$const, ""], "Invalid library");
          }
        } else {
          return $decode.failure([$List$Empty$const, ""], "Invalid library");
        }
      }
    },
  );
}

function defaults() {
  let drawings = $list.map(
    $examples.all,
    (d) => {
      let name = d[0];
      let source = d[1];
      return new Drawing(name, source);
    },
  );
  return [drawings, "fan"];
}

export function load() {
  let $ = storage_get("animator-library");
  if ($ instanceof Ok) {
    let saved = $[0];
    let $1 = $json.parse(saved, library_decoder());
    if ($1 instanceof Ok) {
      let drawings = $1[0][0];
      let selected = $1[0][1];
      return [
        $list.map(
          drawings,
          (d) => {
            let name = d[0];
            let source = d[1];
            return new Drawing(name, source);
          },
        ),
        selected,
      ];
    } else {
      return defaults();
    }
  } else {
    return defaults();
  }
}

export function save(drawings, selected) {
  let pairs = $list.map(drawings, (d) => { return [d.name, d.source]; });
  let encoded = $json.to_string(
    $json.array(
      listPrepend(
        $json.array(
          $list.map(
            pairs,
            (p) => {
              let name = p[0];
              let source = p[1];
              return $json.array(
                listPrepend(
                  $json.string(name),
                  listPrepend($json.string(source), $List$Empty$const),
                ),
                (x) => { return x; },
              );
            },
          ),
          (x) => { return x; },
        ),
        listPrepend($json.string(selected), $List$Empty$const),
      ),
      (x) => { return x; },
    ),
  );
  return storage_set("animator-library", encoded);
}
