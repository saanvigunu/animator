//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import { Ok, Error, Empty as $Empty, CustomType as $CustomType } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class LibraryState extends $CustomType {
  constructor(current_name, drawings) {
    super();
    this.current_name = current_name;
    this.drawings = drawings;
  }
}
export const LibraryState$LibraryState = (current_name, drawings) =>
  new LibraryState(current_name, drawings);
export const LibraryState$isLibraryState = (value) =>
  value instanceof LibraryState;
export const LibraryState$LibraryState$current_name = (value) =>
  value.current_name;
export const LibraryState$LibraryState$0 = (value) => value.current_name;
export const LibraryState$LibraryState$drawings = (value) => value.drawings;
export const LibraryState$LibraryState$1 = (value) => value.drawings;

const source_sep = "\n<<<ANIMATOR_SOURCE_SEP>>>\n";

const drawing_sep = "\n<<<ANIMATOR_DRAWING_SEP>>>\n";

const storage_key = "animator_library_v1";

export function default_library() {
  let drawings = $examples.all;
  let _block;
  if (drawings instanceof $Empty) {
    _block = "untitled";
  } else {
    let name = drawings.head[0];
    _block = name;
  }
  let first_name = _block;
  return new LibraryState(first_name, drawings);
}

function decode_library(raw) {
  let $ = $string.split(raw, drawing_sep);
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let rest = $.tail;
    if (!(rest instanceof $Empty)) {
      let current_name = $.head;
      return $result.try$(
        $list.try_map(
          rest,
          (chunk) => {
            let $1 = $string.split_once(chunk, source_sep);
            if ($1 instanceof Ok) {
              let name = $1[0][0];
              if (name !== "") {
                return $1;
              } else {
                return new Error(undefined);
              }
            } else {
              return new Error(undefined);
            }
          },
        ),
        (drawings) => {
          if (drawings instanceof $Empty) {
            return new Error(undefined);
          } else {
            return new Ok(new LibraryState(current_name, drawings));
          }
        },
      );
    } else {
      return new Error(undefined);
    }
  }
}

/**
 * Load the saved drawing library from localStorage, falling back to 
 * examples.all if nothing valid is saved yet
 */
export function load_library() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let _pipe = decode_library(raw);
    return $result.unwrap(_pipe, default_library());
  } else {
    return default_library();
  }
}

function encode_library(state) {
  let _block;
  let _pipe = $list.map(
    state.drawings,
    (entry) => {
      let name = entry[0];
      let source = entry[1];
      return (name + source_sep) + source;
    },
  );
  _block = $string.join(_pipe, drawing_sep);
  let encoded_entries = _block;
  return (state.current_name + drawing_sep) + encoded_entries;
}

/**
 * Persist the current drawing name and all drawings ot localStorage.
 */
export function save_library(state) {
  return storage_set(storage_key, encode_library(state));
}
