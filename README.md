# Molecular Discovery — HIV-1 HLA Class I Epitope Prediction

An interactive scientific presentation replacing a traditional PowerPoint for a 10-minute
university bioinformatics group project.

Built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**,
**Mol\*** (molecular visualization), **Recharts** and **Lucide React**.

---

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 — **English** is the default language.

## 🌐 Live presentation

The presentation is published with GitHub Pages at
https://nourbenchaaben.github.io/immunitie/. Pushes to `main` automatically build
and deploy the site through the GitHub Actions workflow.

### Production build

```bash
npm run build
npm run preview
```

---

## 🧭 Navigation

| Key            | Action                              |
| -------------- | ----------------------------------- |
| `→` / `Space`  | Next slide                          |
| `←`            | Previous slide                      |
| `Home` / `End` | First / last slide                  |
| `O`            | Toggle slide overview               |
| `N`            | Toggle speaker notes                |
| `R`            | Toggle references panel             |
| `F`            | Toggle fullscreen                   |
| `Esc`          | Close overview / panels             |

Also available: touch swipe, bottom progress bar with jump points, top-right
controls, and automatic control-hiding in fullscreen on inactivity.

---

## 🌐 Language

Use the top-right **EN | FR** toggle. Selection is stored in `localStorage`.
All UI text, notes, references, and tooltips translate — **scientific identifiers,
allele names, protein names and peptide sequences are never translated**.

Translations live in:

- `src/locales/en.ts`
- `src/locales/fr.ts`

---

## 🧬 Importing real prediction results

**No fabricated scores or peptides are shipped.** The results slide(s) stay in a
pending state until real data is added.

Edit `src/data/results.ts` and populate the `results` array. Each entry has the
shape:

```ts
{
  id: 'A0201-01',
  sequence: 'XXXXXXXXX',
  start: 133,
  end: 141,
  alleleId: 'A0201',
  syfpeithiScore: 28,           // number or null
  iedbPercentileRank: 0.4,       // 0–100; lower = stronger
  iedbIc50: 18.5,                // nM or null
  predictionMethod: 'NetMHCpan 4.1 EL',
  source: 'SYFPEITHI'            // or 'IEDB'
}
```

Fields that a source doesn't provide can be `null`. Helpers in the same file
(`getTopPeptides`, `getOverlapForAllele`, `getCandidatePeptides`, etc.) handle
ranking, overlap, and candidate selection automatically.

Slides that consume this data:

| Slide                                    | Consumes                             |
| ---------------------------------------- | ------------------------------------ |
| 05 · SYFPEITHI results                   | `getTopPeptides(allele, 'SYFPEITHI')` |
| 06 · IEDB results                        | `getTopPeptides(allele, 'IEDB')`      |
| 07 · Comparison                          | `getOverlapForAllele` + `getPeptidesAcrossAlleles` |
| 08 · Candidate selection                 | `getCandidatePeptides`                |

Alleles are defined in `src/data/alleles.ts`. Add more there.

---

## 🧫 Molecular visualization

`src/components/ProteinViewer.tsx` wraps **Mol\*** and loads **PDB 3H47**
(HIV-1 capsid hexamer) from RCSB.

- Rotate: mouse drag
- Zoom: scroll
- Reset camera: button bottom-right
- Representation controls: use Mol\*'s built-in interactions
- Attribution: clickable PDB 3H47 link appears in the bottom-left corner

Mol\* is **lazily imported** only when Slide 02 is active — it is not part of the
initial bundle.

If RCSB fails to load, the viewer shows a graceful fallback with a direct link to
the structure.

---

## 📁 Data files

| File                             | Purpose                                                          |
| -------------------------------- | ---------------------------------------------------------------- |
| `src/data/presentation.ts`       | Slide metadata and suggested timing (≈ 10 min total)             |
| `src/data/alleles.ts`            | The three HLA class I alleles used                               |
| `src/data/results.ts`            | Prediction results (**populate with real data**)                 |
| `src/data/candidates.ts`         | Candidate selection (derived from `results.ts`)                  |
| `src/data/references.ts`         | Scientific references shown in the references panel              |

---

## 🖨 Slides overview

| #  | Slide                            | Visual                                          |
| -- | -------------------------------- | ----------------------------------------------- |
| 01 | Introduction — HIV-1             | 3D rotating virus (SVG), annotations            |
| 02 | Gag p24 — The Viral Capsid       | Mol\* 3D structure (PDB 3H47) + schematic       |
| 03 | From Protein to Sequence         | Workflow, FASTA panel, 3 stat callouts          |
| 04 | Two Prediction Approaches        | Split-screen with central peptide-HLA diagram   |
| 05 | SYFPEITHI Predictions            | HLA tabs, chart/table, pending state            |
| 06 | IEDB Predictions                 | HLA tabs, chart/table, pending state            |
| 07 | Finding the Overlap              | Venn + peptide × HLA heatmap                    |
| 08 | Selecting a Candidate            | Candidate cards + rationale, pending state      |
| 09 | Beyond In Silico                 | Conceptual validation timeline                  |
| 10 | From Prediction to Validation    | Convergence animation + closing statement       |

---

## 🎨 Design system

- **Background**: `#080F1E` → `#050810` (deep navy → near black)
- **Secondary**: `#14243B`
- **Primary accent**: `#32D5E8` (cyan) — SYFPEITHI, primary highlights
- **Secondary accent**: `#A78BFA` (violet) — IEDB, secondary highlights
- **Text**: `#F1F5F9` / muted `#94A3B8`
- **Fonts**: **Space Grotesk** (headings), **Inter** (body), **JetBrains Mono** (data)

Animation respects `prefers-reduced-motion`.

---

## 🔬 Scientific accuracy

- UniProt accession **P04591** with Gag region 1–500, p24 (capsid) 133–363 (231 aa).
  Verify against UniProt before finalizing.
- HLA alleles: **HLA-A\*02:01**, **HLA-A\*03:01**, **HLA-B\*07:02**.
- Peptide length: **9 aa**.
- Structural identifier: **PDB 3H47** — HIV-1 capsid hexamer (Pornillos et al., 2009).
- **No predicted scores or peptide sequences are invented.** Empty states appear
  until real data is loaded.

---

## 🗣 Speaker notes & timer

- `N` opens presenter notes for the current slide (EN/FR).
- Suggested durations per slide appear in the notes panel (sum ≈ 10 min).
- Presenter timer: click the ⏱ icon in the top navigation.

---

## 📚 References

Accessible via the 📖 icon in the top bar. Includes:

- UniProt P04591
- SYFPEITHI
- IEDB
- RCSB PDB 3H47
- Pornillos et al. (2009)
- Nielsen et al. — NetMHCpan

All links open in a new tab.

---

## 🧩 Stack summary

- **React 18** + **TypeScript** + **Vite 5**
- **Tailwind CSS 3** (custom palette)
- **Framer Motion** — slide transitions and interactions
- **Mol\*** — 3D molecular viewer (lazy-loaded)
- **Recharts** — scientific bar charts
- **Lucide React** — icon set
- **localStorage** — persists language

---

## 🤝 Customisation

- **Change titles/text**: edit `src/locales/en.ts` and `src/locales/fr.ts`
- **Change HLA alleles**: edit `src/data/alleles.ts`
- **Change the PDB** (e.g. a different capsid structure): change `pdbId` in
  `src/slides/Slide02Protein.tsx`
- **Load real predictions**: fill `src/data/results.ts`
- **Change styling**: edit `tailwind.config.js` (palette, fonts) and
  `src/styles/globals.css`

---

## ✅ Requirements

Node.js **18+** and npm **9+**.
