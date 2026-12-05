# Browser verification

`npm run test:browser` drives the real interface against synthetic responses. Desktop is 1440 × 1000; mobile is 390 × 844. Both themes use reduced-motion mode. Startup tests delay the app module to verify the home screen is present before initialization and no anatomy code/assets are requested.

Set `SAVE_SCREENSHOTS=1` to keep review screenshots of the checked views in `test-results/screenshots/`, which Git ignores.

Tests also cover graphics failure with searchable fallback, older-answer context, new-question reset, and discarded unreviewed chunks.

The redesign also verifies direct citation opening, unchanged conversation width, keyboard focus looping and restoration, lazy visual-guide loading, sourced treatment limitations, reduced motion, 320 px layouts, reading the beginning of long answers, and preserving turn timestamps through clarification and reset. The mobile clarification check uses a synthetic ankle question. No real patient conversation is used for fixtures.

## Mechanism guides

Every state of all ten additional guides is checked at desktop and 320 px mobile widths in both themes: asthma, reflux, kidney stones, gallstones, osteoarthritis, disc and nerve, arterial plaque, imaging reports, blood pressure, and ECG signals. Titles, source links, diagram labels, overflow, focus restoration, older-answer topics, unknown IDs, and delayed imports after reset are covered. The guides use synthetic answers and show conceptual diagrams, not clinical scans.

The visual-guide button appears above the reviewed answer so it remains discoverable before long text and source lists. Selecting it opens the interactive illustration.

## Patient tools

The Tools button in the header (or the `#tools` deep link) opens a catalogue of eleven patient tools in six groups. A single tool opens from the catalogue, from the `#tool=<key>` deep link, from the launch button under a chat answer that used it, or from the "Try the tool" link in a visual guide. Each tool runs without a language model and shows its source and scope. `tests/browser/tools*.spec.js`, `logs.spec.js`, and `sheets.spec.js` check them with synthetic inputs at desktop and 320 px mobile widths in both themes.

| Tool (key) | Group | What it does |
| --- | --- | --- |
| Child fever-medicine amount (`child_dose_check`) | Babies and children | Fever-medicine amount for a weight band, shown on a syringe picture. |
| Growth percentiles (`growth_percentile`) | Babies and children | Weight, length or head size placed on WHO and CDC growth curves. |
| Oral rehydration planner (`ors_planner`) | Babies and children | Oral rehydration amounts with a teaspoon timer. |
| Home blood pressure log (`bp_log_summary`) | Heart, blood pressure and sugar | Home blood pressure log with morning and evening averages and the pressure bands. |
| Glucose pattern view and A1c (`glucose_log_pattern`) | Heart, blood pressure and sugar | Glucose readings by time of day, plus an A1c conversion. |
| Peak-flow zone (`peak_flow_zone`) | Breathing and heart failure | A peak-flow reading placed in the green, yellow or red zone. |
| Daily weight check (`hf_weight_zone`) | Breathing and heart failure | Daily weight compared with yesterday and last week. |
| Read a lab result (`lab_result_reader`) | Test results | A lab value placed against the range printed on the report. |
| Medication schedule sheet (`medication_schedule`) | Medicines and staying safe at home | Printable medication grid of what each label says and when. |
| Fall-risk checklist (CDC STEADI) (`steadi_fall_risk`) | Medicines and staying safe at home | The twelve-question CDC STEADI fall-risk checklist. |
| When-to-call sheet (`when_to_call`) | After a hospital visit | Printable when-to-call sheet of warning signs and who to call. |

The medication sheet and the when-to-call sheet are also checked in print layout.

### Links from the visual guides

Two visual guides end with a "Try the tool" button that reuses the `open-tool` action: Understanding blood pressure opens `bp_log_summary`, and How asthma affects an airway opens `peak_flow_zone`. A guide declares this with an optional `tool: { key, label }` field in `static/js/education-guides.js`; guides without the field show no button. `tests/browser/education.spec.js` covers the link, opening with Enter, a 320 px dark layout, and the guides that have no link.
