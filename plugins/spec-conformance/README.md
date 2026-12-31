# spec-conformance

## What it does

Makes an existing pile of design documents navigable. It answers the question a
large document set stops being able to answer: **which document about this
subject is currently true?**

Checking schema and naming is how it gets there, not the point of it.

## Runtime support

| Runtime     | Supported | Measured on |
| ----------- | --------- | ----------- |
| Claude Code | yes       | 2.1.251     |
| Codex CLI   | partial   | 0.151.0 and 0.179.0 (`gpt-6.3-astra`, 2026-12-31: `plan-status-triage`, `pile-migration`, `spec-incremental-sync`); see Verify |
| Grok CLI    | yes       | 1.0.13      |
| Gemini CLI  | yes       | 0.57.0      |

The scripts are thin launchers: each runs the matching CLI of
[`@modootoday/devtools-doc-lifecycle`](https://www.npmjs.com/package/@modootoday/devtools-doc-lifecycle)
(MIT) at an exact version through `npx`, so the first run needs network access to npm.
The implementation, its tests and its fixes live in that package's repository,
[modootoday/devtools-public](https://github.com/modootoday/devtools-public). The skills are
the one surface all four runtimes load. No hooks, so nothing depends on a runtime's hook
contract.

## Install

```
claude plugin marketplace add modootoday/marketplace
claude plugin install spec-conformance@modootoday
```

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add spec-conformance@modootoday
```

```
grok plugin marketplace add modootoday/marketplace
grok plugin install spec-conformance --trust
```

Gemini CLI: clone and
`gemini extensions link <repo>/plugins/spec-conformance --consent`.

## What it registers

| Kind   | Name                      | Detail                                                        |
| ------ | ------------------------- | -------------------------------------------------------------- |
| skill  | `spec-layout`             | which layout rules are invariant and which are yours to set     |
| skill  | `document-normalization`  | how to normalise a pile without compressing or inventing        |
| script | `scripts/check.mjs`       | schema, naming, placement, and the page-to-code link            |
| script | `scripts/cluster.mjs`     | documents that share a subject, and what each group declares    |
| script | `scripts/graph.mjs`       | graph invariants and five scoped views                          |
| script | `scripts/discover.mjs`    | every document-shaped file, with signals and no classification  |
| script | `scripts/derive.mjs --classified` | evidence for whatever the reading pass identified, layout or not |
| script | `scripts/derive.mjs`      | evidence for a migration: timeline, declared relations, implementation traces |
| script | `scripts/apply.mjs`       | writes the normalised copy from decisions, refusing unevidenced ones |
| skill  | `pile-migration`          | how to read a pile and decide, including judging whether work happened |
| skill  | `spec-incremental-sync`   | recent commits read against the documents that govern them, edited in place with commits cited |
| skill  | `plan-status-triage`      | plans judged applied, partial, obsolete or active from the tree, archived or promoted |

## Document kinds

| Kind       | Filename                   | Notes                                          |
| ---------- | -------------------------- | ---------------------------------------------- |
| `decision` | `NNNN-slug.md`             | MADR filename and status vocabulary            |
| `plan`     | `YYYYMMDDHHMMSS-slug.md`   | may be a directory of chapters                 |
| `sot`      | `slug.sot.md`              | one domain level, closed vocabulary            |
| `page`     | `slug.page.md`             | requires `route` and `implements`              |

`page` earns its own kind because `implements` names a source file the checker
verifies. A screen that was deleted or renamed turns its document red on its
own, which is the only place in this plugin where documentation rot is caught by
a machine rather than noticed by a person.

## Four rules you cannot configure

An id is the filename stem; the kind is readable from the filename; a domain is
one level and the directory agrees with the field; two documents in one spec
root cannot share an id.

Everything else — root location, directory names, pluralisation, sharding,
vocabularies, review intervals — is configuration, because none of it affects
whether a link resolves.

## Discover before you check

A checker that only sees documents already in the layout cannot see the pile it
exists to sort out. `discover.mjs` therefore assumes nothing — not a directory,
not a filename shape, not a frontmatter field — and reports every document-shaped
file in the repository with the signals a reader would want.

It classifies nothing. Whether a file is a proposal, a decision, a readme or a
meeting note is a reading judgement, and a heuristic deciding it here would be a
convention imposed on a repository that has not chosen one.

The difference is not small. On the reference repository the convention-bound
scan saw 1,517 documents; discovery found 9,029, most of them in directories the
convention never mentioned.

`check.mjs` and `graph.mjs` apply **after** adoption, to documents that are in
the layout. Running them on an unconverted repository is expected to report
almost everything, and that is not useful.

## The classification is the handoff

The reading pass writes one line per file to
`.spec/_work/classifications.jsonl`:

```json
{ "path": "notes/gateway-rewrite.md", "kind": "plan" }
{ "path": "README.md", "kind": "none" }
```

`derive.mjs` reads it when it exists and scans the layout when it does not, so
the same pipeline serves a repository that has adopted the convention and one
that has never heard of it. `kind: "none"` drops the file, which is the expected
answer for most of them.

A file the classification accepts is derived even when nothing about its name or
location would have qualified it. On the reference repository `sots/INDEX.md` is
a source of truth whose filename matches no configured shape; the scanner would
never have seen it, and the reading pass admits it in one line.

## Derive, decide, apply

Migrating an existing pile is five stages and the two that matter are not
scripts.

`derive.mjs` searches history in the window between a document's first and last
edit -- the only period it was demonstrably alive -- and widens past it only when
that comes back empty, saying so when it does. Beyond that it proves what
filenames, directories and git can prove: ids, kinds,
domains, creation and modification dates, rename lineage, relationships someone
already wrote down, and implementation traces — which paths a document names,
whether they still exist, whether they were touched after it was written, and
whether any commit cites it.

A reader then decides status, relationships and placement **by reading the
documents**, guided by the `pile-migration` skill.

`apply.mjs` writes the normalised copy and refuses any decision that records no
evidence, any status outside the vocabulary, and any supersede without a named
successor. It never modifies the source pile.

Measured on the reference repository's first migrated cluster: six documents,
bodies byte-identical to their originals, and three of the six statuses decided
against what the documents said about themselves -- their headers still read
"waiting" long after a roadmap's change register recorded them complete. Neither
the filenames, the frontmatter nor the file tree carried that; it came from
reading the register those documents cited.

The split exists so the boundary between what was proven and what was judged
stays visible in the output. A single script doing all three would produce a
normalised pile whose confident fields nobody can audit.

## History is part of the graph

A graph of documents can only report what documents say about each other. This
one also carries commits: a document names paths, history says who touched them
afterwards, and commit subjects sometimes cite the document by name.

`--view timeline --id <document>` draws that chain — the document, then every
commit since it was written that touched an area it named or cited it, in order.
It is the evidence for whether the work described actually happened, and it is
evidence rather than a verdict: a commit touching the area is not the plan being
carried out, and a plan can be completed under an entirely different name.

On the reference repository this adds 75,384 commit edges to 609 document edges,
which is the proportion to expect: documents say little about each other and
history says a great deal about them.

## It groups; it does not pick

`cluster.mjs` shows which documents share a subject and what each group has
declared about itself. It never nominates a winner. Which document is current is
a judgement, and a tool that guesses produces an answer nobody checked.

## Failure mode

**fail-open, and nothing blocks.** Every script reports and exits zero. A
document set with findings is the normal starting state of any repository old
enough to need this, not a failure of the tool.

## Configuration and how to disable

Optional `spec-conformance.json` at the repository root:

```json
{
  "root": ".spec",
  "kinds": { "sot": { "dir": "sots", "idField": "id", "domain": ["architecture", "conventions"] } }
}
```

Set `"root": "."` when documents live at the top level, which is the shape a
pile arrives in before it is split per package. Disable the plugin the way your
runtime disables plugins; there is nothing to clean up.

## Data written

`check`, `cluster` and `graph` write nothing at all.

`derive` writes one dossier file under the work directory. `apply` writes the
normalised copies, and only with `--write`.

**Neither ever modifies the source pile.** During a migration the originals stay
exactly where they are, so the normalised copy can be thrown away and redone
without having lost anything.

## Verify

```
node scripts/check.mjs .
node scripts/cluster.mjs .
node scripts/cluster.mjs . --subject <name>
node scripts/graph.mjs . --findings
node scripts/graph.mjs . --view domains
node scripts/graph.mjs . --view neighborhood --id <document-id> --depth 2
node scripts/graph.mjs . --view timeline --id <document-id>
```

```
node scripts/discover.mjs .
node scripts/derive.mjs .                     # scans the layout
node scripts/derive.mjs . --classified <file> # or takes the reading pass output
node scripts/apply.mjs .            # plan only
node scripts/apply.mjs . --write
```

The test suite lives with the implementation in
[modootoday/devtools-public](https://github.com/modootoday/devtools-public)
(`bun run test`). It is hand-written inputs against hand-written expectations, plus a
synthetic repository with fixed commit dates that runs derive, apply, check and
graph end to end. Every document in that fixture is a defect that happened once:
a wikilink inside a code span, an empty inline list read as a name, a horizontal
rule taken for frontmatter, a reference left pointing at a name a rename retired.

Prove it can fail: rename a document so its stem no longer matches its declared
id, and `check` must report it. Then hand `apply` a decision with no evidence
field and confirm it is refused rather than written. The suite itself was checked
the same way -- reverting the horizontal-rule guard makes it report the body it
lost, and reverting the repointing makes it report the retired name.

Measured on the repository this was written in, carried through to the end.

Discovery found 9,029 document-shaped files where the convention-bound scan saw
1,517. Of the 1,548 the derivation reaches, 1,532 were normalised and 17 were
classified as not design documents -- evidence files a plan produced, a
template, and one runtime instruction file an agent reads by path.

The normalised set is 1,231 plans, 147 decisions, 124 sources of truth and 30
pages, with no filename, id, kind or placement violations. 2,944 document edges
and 75,560 commit edges. Thirty-eight statuses are empty because nobody could
decide them, and every document is unreviewed, because migrating a document is
not reviewing it.

Graph findings fell from 129 to 29 as the boundary closed, and the 29 that
remain are true: three superseded files that no longer exist, references into
source code, and names belonging to layers outside this layout.

Every body was compared against its source with frontmatter stripped from both
sides: 1,532 identical. That check is worth running, because two things were
breaking it -- the repository's own formatter realigning tables in the copies,
and a document opening with a horizontal rule losing 146 lines to a writer that
took the rule for frontmatter.

Reading changed the answer often enough to be the point. Three of the first six
briefs still described themselves as waiting, four months after a roadmap's
change register recorded them complete. Eighty-five sources of truth were
addressed by an id their filename did not carry, across 1,390 wikilinks, none of
which used the filename. A shutdown plan's frontend phase went further than
written while its backend phase never happened. Two persist plans were reversed
two days later by a successor whose title calls the earlier decision a
misjudgement.

The plugin ships an eval suite (`claude plugin eval plugins/spec-conformance --no-publish`). Measured
20261004 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `layout-domain-in-id` | spec-layout | 0.0 | 1.0 | 2 |
| `normalize-overlong-doc` | document-normalization | 0.67 | 1.0 | 3 |
| `normalize-status-vocab` | document-normalization | 1.0 | 1.0 | 2 |
| `pile-recency-not-currency` | pile-migration | 0.5 | 1.0 | 2 |
| `pile-register-wins` | pile-migration | 1.0 | 1.0 | 2 |
| `typo-fix-not-conformance` | negative: the skill must not fire | 1.0 | 1.0 | 2 |
| `plans-folder-triage` | plan-status-triage | 0.00 | 1.00 | 2 |
| `week-of-commits-spec-sync` | spec-incremental-sync | 0.00 | 0.50 | 2 |

A case that already passes without the plugin stays in the suite to catch a regression, not as evidence that the skill helps.

### Other runtimes

Codex scores, measured 2026-12-31 on `codex-cli 0.179.0` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `plans-folder-triage` | plan-status-triage | 0.00 | 1.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `pile-recency-not-currency` | pile-migration | 0.00 | 1.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `week-of-commits-spec-sync` | spec-incremental-sync | 0.00 | 1.00 | 2/2 | 2026-12-31 |

## Security

It copies document bodies verbatim into a second location. Whatever a document
holds, its copy holds too, and the copy usually gets committed — so a credential
or an internal detail that was in one file is now in two, and a directory someone
ignored is now a directory someone reviews. Look at what you are normalising
before you commit the result.

The originals are never modified. A migration that goes wrong is thrown away by
deleting the destination, which is the property that makes the rest of it safe to
attempt.

`derive` runs git read-only to recover dates and commit evidence, so inspecting a
repository cannot change it. Nothing here opens a network connection.

Reading a document is a judgement, and this tool does not make it. The evidence it
gathers is evidence; a status written without someone having read the document is
a guess with a citation attached, which is worse than an empty field.

## License

MIT
