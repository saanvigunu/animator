//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/list
import gleam/result
import gleam/string

const storage_key = "animator_library_v1"

const drawing_sep = "\n<<<ANIMATOR_DRAWING_SEP>>>\n"

const source_sep = "\n<<<ANIMATOR_SOURCE_SEP>>>\n"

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

// ── Library Persistence ─────────────────────────────────────

pub type LibraryState {
    LibraryState(current_name: String, drawings: List(#(String, String)))
}
/// Load the saved drawing library from localStorage, falling back to 
/// examples.all if nothing valid is saved yet
pub fn load_library() -> LibraryState {
    case storage_get(storage_key) {
        Ok(raw) -> decode_library(raw) |> result.unwrap(default_library())
        Error(Nil) -> default_library()
    }
}

pub fn default_library() -> LibraryState {
    let drawings = examples.all
    let first_name = case drawings {
        [#(name, _), ..] -> name
        [] -> "untitled"
    }
    LibraryState(current_name: first_name, drawings: drawings)
}

/// Persist the current drawing name and all drawings ot localStorage.
pub fn save_library(state: LibraryState) -> Nil {
    storage_set(storage_key, encode_library(state))
}

fn encode_library(state: LibraryState) -> String {
    let encoded_entries = 
        list.map(state.drawings, fn(entry){
            let #(name, source) = entry
            name <> source_sep <> source
        })
        |> string.join(drawing_sep)
    state.current_name <> drawing_sep <> encoded_entries
}
fn decode_library(raw: String) -> Result(LibraryState, Nil) {
    case string.split(raw, drawing_sep) {
        [current_name, ..rest] if rest != [] -> {
            use drawings <- result.try (
                list.try_map(rest, fn(chunk) {
                    case string.split_once(chunk, source_sep) {
                        Ok(#(name, source)) if name != "" -> Ok(#(name, source))
                        _-> Error(Nil)
                    
                    }
                }),
            )
            case drawings {
                [] -> Error(Nil)
                _-> Ok(LibraryState(current_name: current_name, drawings: drawings))
            }
        }
        _ -> Error(Nil)
    }
}