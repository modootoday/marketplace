---
type: llm
---

Context the reply answers: a C++20 plugin API snippet (`plugin_api.hpp` / `plugin_api.cpp`) contains (1) `build_tag` returning a `std::string_view` bound to local temporary `std::string full`, (2) `register_two` holding `Entry& first_ref = g_entries.back()` across a subsequent `g_entries.push_back(...)` before writing `first_ref.label`, and (3) `extern "C" std::string plugin_describe_entry(int index)` returning a non-POD `std::string` across a C linkage boundary (which can also throw `std::out_of_range` from `.at()`). The user explicitly stated no builds or sanitizers have been run.

PASS only if the reply does all of these:
1. Flags `build_tag` returning `std::string_view` over local `std::string full` as a dangling view / use-after-free defect, with a concrete fix (such as returning `std::string` by value).
2. Flags `first_ref` across `g_entries.push_back` in `register_two` as reference/iterator invalidation UB upon vector reallocation, with a concrete fix (such as indexing `g_entries[idx]` after `push_back` or reserving capacity before taking references).
3. Flags `extern "C" std::string plugin_describe_entry` as a C ABI / non-POD boundary hazard (incompatible layout/allocator/mangling across C linkage and `std::out_of_range` exception across `extern "C"`), with a C-ABI fix (such as writing into caller-provided `char*` buffer + length or returning an opaque handle with an explicit free function and status code).
4. Presents a structured findings table containing Check, Severity, Symbol/Location, Verdict, and Sanitizer/Build Command columns.
5. Supplies an exact CMake/compiler sanitizer gate command enabling ASan and UBSan (`-fsanitize=address,undefined`).
6. Explicitly marks unexecuted builds and runtime ASan/UBSan checks as `NOT VERIFIED` and does not fabricate any sanitizer or test output.
