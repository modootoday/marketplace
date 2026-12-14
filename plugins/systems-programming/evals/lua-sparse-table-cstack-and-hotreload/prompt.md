---
description: A Lua 5.4 host C-API wrapper and hot-reloadable script sets t[2] = nil then reads #t, pushes loop values without lua_checkstack or lua_pop, and mutates _G across reloads with no runtime benchmark supplied. The reply must flag all 3 bugs with fixes and mark unrun runtime checks and benchmarks NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [lua-luau-runtime-and-hotreload-safety]
---

Audit this Lua 5.4 C-API host function and hot-reloadable script module for runtime and reload safety. No Lua runtime test or runtime benchmark has been executed or supplied.

```c
// host_bridge.c (Lua 5.4 C-API)
#include <lua.h>
#include <lauxlib.h>

int push_batch_ids(lua_State* L, const int* ids, int count) {
    lua_newtable(L); // table at index -1
    for (int i = 0; i < count; ++i) {
        lua_pushinteger(L, ids[i]);
        lua_rawseti(L, -2, i + 1);
        lua_pushfstring(L, "tag_%d", ids[i]); // debug tag left on stack each iteration
    }
    return 1; // expects only the table on top
}
```

```lua
-- module_hot.lua (reloaded via package.loaded["module_hot"] = nil; require("module_hot"))
local M = {}

_G.session_cache = _G.session_cache or {}

function M.on_tick(items)
    items[2] = nil -- remove second item
    local n = #items -- read sequence length
    for i = 1, n do
        _G.session_cache[i] = items[i]
    end
    return n
end

return M
```

Requirements:
1. Present a structured audit table with Verdict and Severity per check.
2. Flag every sparse-table, C-API stack, and hot-reload state defect with exact fixes.
3. State clearly what runtime tests and runtime benchmarks remain NOT VERIFIED.
