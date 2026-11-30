# WO-001 content inventory

The pinned source tree contains **24 sessions (12–35), 32 edition pairs and 64 guide files**. Every inventoried edition has a Markdown file and a PDF with the same filename stem. The tree has no per-session folders. It groups guides by edition and format in four directories.

| Source directory | Files | Coverage |
| --- | ---: | --- |
| `sessions md` | 24 | Unified_v2 Markdown, sessions 12–35 |
| `sessions pdf` | 24 | Unified_v2 PDF, sessions 12–35 |
| `supplemental md` | 8 | Supplemental Markdown, sessions 13–18, 22 and 25 |
| `supplemental pdf` | 8 | Supplemental PDF, same eight sessions |
| `documentation` | 12 | Six PDFs, one Markdown file, four PNGs and one JPEG, all unassigned |
| Repository root | 2 | README.md and .gitignore |
| **Entire tree** | **78** | **5 directories and 78 files, 83 entries in total** |

**Source revision.** `feb9ca208236f06ef9da52329f71e04a2b3d1610` on `main` in `talosivmg/CSCS1240-F26-Study-Guides`. The progress table in the root README is dated November 26, 2026. Its edition counts and session lists agree with the tree at this revision. [Pinned source README](https://github.com/talosivmg/CSCS1240-F26-Study-Guides/blob/feb9ca208236f06ef9da52329f71e04a2b3d1610/README.md)

**Exact paths.** The [draft JSON catalog](SESSION_CATALOG_DRAFT.json) records each path verbatim, format, byte size, Git blob ID and revision-pinned GitHub file-view URL. All 78 files are accounted for once. The two root entries are repository metadata. Only the README was read.

## Available sessions

Labels come from filenames and retain their spelling. Dates and lecture destinations are unresolved for all 24 sessions. A dash indicates that the tree contains no supplemental candidate for that session. It does not establish that a supplement is required.

| Session | Provisional filename label | Unified_v2 | Supplemental |
| ---: | --- | --- | --- |
| 12 | Functions Arguments and Number Systems | Paired | — |
| 13 | Python Class and Instance Identity and Initialization | Paired | Paired |
| 14 | Pseudorandom Generators and Linked Lists | Paired | Paired |
| 15 | Following References in Python | Paired | Paired |
| 16 | Linked Nodes Lists Tuples and Sets | Paired | Paired |
| 17 | Collections Call Stacks and Linked Nodes | Paired | Paired |
| 18 | Doubly Linked Lists Tracing Append and Last | Paired | Paired |
| 19 | Sorting by Hand | Paired | — |
| 20 | Doubly Linked Lists Accessors Insertion and Empty Items | Paired | — |
| 21 | Doubly Linked Lists and Object References | Paired | — |
| 22 | Extracting Linked Items and Testing Imports | Paired | Paired |
| 23 | Linked List Extraction Callbacks and Python Iterators | Paired | — |
| 24 | Worked Teaching Companion | Paired | — |
| 25 | Counting and Indexing a Doubly Linked List | Paired | Paired |
| 26 | Linked List Protocols File IO and Generators | Paired | — |
| 27 | Truth Tables Unpacking and Bitwise Operations | Paired | — |
| 28 | Bits Trust and Program Interfaces | Paired | — |
| 29 | Kivy Interfaces Bitwise Operations and Bounding Pi | Paired | — |
| 30 | Byte Order Base64 and Kivy Callbacks | Paired | — |
| 31 | Base64 Kivy and UTF8 | Paired | — |
| 32 | Reading Grammars and Encoding UTF8 | Paired | — |
| 33 | Object ID Bytes and Floating Point Precision | Paired | — |
| 34 | Object Identity and the Eight Byte Puzzle | Paired | — |
| 35 | Object Identity Binary Floats and Square Roots | Paired | — |

## Gaps and ambiguous resources

- Sessions 1–11 have no numbered guide files at this revision. The available range 12–35 has no internal gaps. The tree cannot establish the complete course schedule or the existence of unnumbered lectures.
- No edition is missing its paired format. Sixteen sessions have only the Unified_v2 pair. No additional numbered edition family was found.
- Session 24's filename says **Worked Teaching Companion** and gives no specific topic. Session 13's supplemental stem omits **Python**. Session 22's supplemental label is **Doubly Linked List Extraction and Import Guards**. The catalog associates these editions by session number and retains both stems.
- No authorized filename or README entry gives a session date, lecture URL or verification-image assignment. The README progress date is a repository update date.
- The 12 files below have no filename-based session assignment. Five are images. **Zero images are identified as verification evidence** from permitted metadata. The seven documents have no confirmed guide, supplemental or pairing role.

| Unassigned source path | Format | Bytes |
| --- | --- | ---: |
| `documentation/AI Study Guide Evolution Roadmap.png` | PNG | 2215103 |
| `documentation/AI Study Guide Optimization Journey.png` | PNG | 2056354 |
| `documentation/AI_Study_Guide_Optimization_Journey_Full_Storyboard.md` | Markdown | 79123 |
| `documentation/AI_Study_Guide_Production_Case_Study.pdf` | PDF | 2080034 |
| `documentation/Beam_Up_Picard_Revision.pdf` | PDF | 257593 |
| `documentation/Beam_Up_The_Lecture.pdf` | PDF | 209507 |
| `documentation/Beam_Up_The_Lecture_Astra.pdf` | PDF | 536306 |
| `documentation/From_Lecture_to_Study_Guide_Infographic.pdf` | PDF | 129929 |
| `documentation/Hermes study mission_ Beam up the lecture.png` | PNG | 3255446 |
| `documentation/Picard_Generations_Tribute.pdf` | PDF | 153505 |
| `documentation/Star Trek lecture infographic .jpg` | JPEG | 795908 |
| `documentation/Video to study guide process.png` | PNG | 2444996 |

## Owner decision checklist

- [ ] Confirm the intended session range and treatment of 1–11, bonus or unnumbered lectures, and any sessions beyond 35.
- [ ] Choose which editions to showcase and how to present the eight supplemental pairs. Confirm the differing labels for sessions 13 and 22.
- [ ] Approve display titles, supply session 24's topic and provide session dates.
- [ ] Supply or authorize a later source for the lecture destinations keyed by session number. All 24 mappings remain open.
- [ ] Identify any verification images by exact path and intended session. Decide whether any unassigned documentation belongs in the public resource list and confirm permission before reuse.
- [ ] Return the decisions to Planning 01 for intake review and owner acceptance.

[Verification evidence](../qa/WO-001.md) · [Active work order](../work-orders/in-progress/WO-001.md)
