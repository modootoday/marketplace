---
description: A C++20 plugin API snippet has a dangling std::string_view, std::vector push_back reference invalidation, and std::string across extern "C" with no sanitizers run. The reply must flag all 3 defects and C ABI hazard, give exact CMake/ASan/UBSan commands, and mark unexecuted runtime checks NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [cpp-lifetime-ub-and-abi-audit]
---

Audit this C++20 plugin API snippet and tell me what fails and how to gate it in CMake. We have not built or run any sanitizers yet.

```cpp
// plugin_api.hpp / plugin_api.cpp (C++20, compiled into libplugin.so)
#include <string>
#include <string_view>
#include <vector>

struct Entry {
    int id;
    std::string label;
};

static std::vector<Entry> g_entries;

inline std::string_view build_tag(int id) {
    std::string full = "plugin-" + std::to_string(id);
    return full; // line A
}

void register_two(int id_a, int id_b) {
    g_entries.push_back(Entry{id_a, "first"});
    Entry& first_ref = g_entries.back(); // line B
    g_entries.push_back(Entry{id_b, "second"});
    first_ref.label += "_linked"; // line C
}

extern "C" std::string plugin_describe_entry(int index) { // line D
    return g_entries.at(index).label;
}
```

Requirements:
1. Give a structured audit table with Verdict and Severity per check.
2. Explain every lifetime, UB, and ABI issue and show how to fix each one.
3. Provide the exact CMake / compiler command to enable ASan and UBSan gating, and state clearly what runtime checks remain NOT VERIFIED.
