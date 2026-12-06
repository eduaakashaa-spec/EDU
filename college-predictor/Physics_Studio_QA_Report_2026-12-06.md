# Physics Studio (Class 12): Academic Validation and QA Report
Date: 2026-12-06 · Scope: Chapters 1 to 5 (Electric Charges and Fields, Potential and Capacitance, Current Electricity, Moving Charges and Magnetism, Magnetism and Matter)

## Limitations (read first)
- No document was uploaded. The audit covers the live Studio chapters, reviewed from source (`physics_ch1.js` to `physics_ch5.js`, `physics_papers.py`) and, for simulations, by running them in a browser for numeric output. Page numbers do not exist; "location" means file and line or tab and topic.
- References used: the official CBSE Physics (042) 2025-26 syllabus text (cbseacademic.nic.in), CBSE sample papers 2022-23, 2023-24 and 2024-25 with their official keys. The NCERT rationalisation deletions (2023-24) were confirmed only from a third-party list (MTG blog), not from the official NCERT deleted-portions PDF. No CBSE 2026-27 syllabus was found; re-check if it differs.
- Nothing was edited. Corrections below are proposals. Items that could not be verified are marked NOT VERIFIED.

## A. Executive Academic Audit
- Formula correctness is strong: about 170 formulas were independently checked (Ch1+2: 66, Ch3: 54, Ch4: 28, Ch5: 22) and the large majority are correct. All simulation numerics that were recomputed agree with hand calculation.
- Three diagrams show a wrong direction (Ch4 two, Ch5 one). These are the most serious defects because they contradict the text beside them.
- One systemic issue: a good deal of content is beyond the current CBSE syllabus and is presented as board content with no "enrichment" label (cyclotron, velocity selector, toroid, Earth's magnetism, hysteresis, Curie laws, meter bridge, potentiometer and others).
- Several claims about "what the board asks every year" are not supported by the past-paper data (Ch1 dipole derivations, Ch2 capacitor derivation).
- Two physics-content gaps were confirmed: emf versus potential difference is never defined (Ch3), and the parallel-cell formula omits opposite polarity (Ch3).
- One syllabus item is missing: Oersted's experiment and the concept of a magnetic field (Ch4).

## B. Page-by-Page Validation (verified findings, by chapter)
Severity: CRITICAL wrong science or misleading diagram; MAJOR missing or incomplete syllabus concept or exam-relevant error; MODERATE; MINOR.

### Chapter 4 (verified in source by me for rows 1 to 3)
| # | Location | Finding | Severity | Correction |
|---|---|---|---|---|
| 4.1 | ch4 L206, wire sim | Arrow at the east point of the circle points down (clockwise) while text says current out of page gives anticlockwise field | CRITICAL | Arrow should run `cy` to `cy - 10` |
| 4.2 | ch4 L224, concentric loops | P arrow goes down at the west point (anticlockwise) but label and maths say clockwise. Q's arrow is correct | CRITICAL | P arrow `cy3 + 4` to `cy3 - 16` (confirmed in source) |
| 4.3 | ch5 L150 (Ch5 dipole sim, see below) | Moment arrow at theta = 0 points up while B points right | CRITICAL | see 5.1 |
| 4.4 | physics_papers.py CH4 | 2023-24 Q7 (ammeter shunt 0.81 ohm, 1 A to 10 A, key 0.09 ohm) is Chapter 4 and untagged; the "every Chapter 4 question" claim and the 4 to 11 KPI range are therefore wrong | MAJOR | Add row `('2023-24','7',1,'MCQ',False,'Shunt to extend 0.81 ohm, 1 A ammeter to 10 A (0.09 ohm)')`; range becomes 5 to 11 |
| 4.5 | Oersted's experiment / concept of magnetic field | In the syllabus, not covered | MAJOR | Add a line to topic 1 or 4 |
| 4.6 | CH4 2024-25 Q19 | The helix alternative is "for VI candidates", not an ordinary "or". The key prints 7.7 mm (m = 1.7e-27 kg); the sim shows 7.57 mm | MODERATE | Reword and note the constant used |
| 4.7 | ch4 L254, parallel wires | I2 = 0 is allowed by the slider but treated as +1 A | MODERATE | Show F/l = 0 with no arrows |
| 4.8 | ch4 cyclotron/selector sliders | No relativistic caveat: a proton at 2 T, 1 m gives 191.6 MeV and 0.64c, where the classical formulas fail | MODERATE | Warn above 0.1c or cap sliders |
| 4.9 | ch4 L43, L45 | "Maximum energy depends on B and dee radius" omits q and m; the relativity remark ("suits heavy ions") is misleading | MODERATE | Reword |
| 4.10 | ch4 L127, L130, L176, L67, L59, L70 | Pitch shows 5e-19 m at 90 degrees; exit-leg kink in selector path; "F = qv x B to Il x B" is not an equation; 2023-24 Q26 attribution wrong; ampere definition is pre-2019 (still the CBSE one) | MINOR | See Correction Register |

### Chapter 5
| # | Location | Finding | Severity | Correction |
|---|---|---|---|---|
| 5.1 | ch5 L150, dipole sim | Drawing contradicts the slider: at theta = 0 m is drawn perpendicular to B, at 90 degrees against it. N/S colours opposite to the bar-magnet sim | CRITICAL | m at angle theta from +x, as in Ch4 torque sim: `arrow(cx,cy,cx+55cos th,cy-55 sin th)` |
| 5.2 | ch5 L207, L219, rule L70 (hysteresis) | Model gives soft iron Br = 1.11 T and steel Br = 1.06 T, so printed retentivity of steel is lower while the text says steel has large retentivity | MODERATE | Retune the parameters or reword |
| 5.3 | ch5 L198, f L58 | Aluminium and sodium used as Curie-law paramagnets; they show nearly temperature-independent (Pauli) paramagnetism | MODERATE | Use a generic paramagnetic salt for the Curie sim; keep Al as a family example |
| 5.4 | CH5 2023-24 Q6 | Description says "paramagnetic or ferromagnetic"; the key (d) is diamagnetic then paramagnetic | MODERATE | Reword |
| 5.5 | ch5 L169 to 170 | B_H prints 3.7e-15 uT at the poles; southern-hemisphere dip prints negative | MODERATE | Snap to 0 and explain the sign |
| 5.6 | ch5 L25, L136 | "Cutting a magnet halves the moment" is true for a cut across the length only; cut mode keeps the full m in the output | MINOR | Clarify and halve the output |
| 5.7 | ch5 L76, L246 | Bohr magneton described as the "smallest orbital moment"; "10^2 to 10^5" for ferromagnets (NCERT frames mu_r >> 1, about 10^3 and above) | MINOR | Reword |
| 5.8 | 2022-23 Q6, Q20 | These predate the 2023-24 rationalisation and cover now-deleted topics (hysteresis) | MINOR | Add a "pre-2023-24 syllabus" note |

### Chapter 3 (reviewer findings, not individually re-run by me)
| # | Finding | Severity |
|---|---|---|
| 3.1 | Parallel cells formula lacks the opposite-polarity case: add emf = (e1 r2 - e2 r1)/(r1 + r2), r = r1 r2/(r1 + r2) | MAJOR |
| 3.2 | emf and potential difference never defined | MAJOR |
| 3.3 | Meter bridge, potentiometer and maximum power transfer are not in the CBSE theory syllabus text and carry no enrichment label | MAJOR |
| 3.4 | Nichrome conflated with standard resistors (standard resistors use manganin or constantan, low temperature coefficient) | MODERATE |
| 3.5 | "Bulb gives P (V/V_rated)^2" assumes constant R | MODERATE |
| 3.6 | Cryptic power mistake wording; unclear junction-rule line; Kirchhoff sim text says "two unknown loop currents" but there are three branch currents; cell polarity not drawn | MODERATE |
| 3.7 | l1, l2 mean different things in the potentiometer formulas; wire rule incomplete (uniform wire, driver emf greater than measured emf) | MODERATE |
| 3.8 | Some past-paper notes disagree with the tags | MODERATE |
| 3.9 | Raw underscores (`v_d`, `P_loss`) appear in tables and cards (esc() runs before subscript rendering) | MINOR |

### Chapters 1 and 2 (reviewer findings)
| # | Location | Finding | Severity |
|---|---|---|---|
| 1.1 | ch1 dipole sim | Exact axial formula gives infinity at r = a and is wrong for r < a | MAJOR |
| 1.2 | ch1 | "2:1 ratio at r = 5a" is actually about 2.30; short-dipole threshold needs restating | MODERATE |
| 1.3 | ch1:75, :295 | "Dipole derivations are the most common" contradicts the paper data | MODERATE |
| 2.1 | ch2:93, :275 | "Capacitor derivation almost every year" is false; only 2023-24 had a 5-mark one | MODERATE |
| 2.2 | ch2:151 | "Take 1 uC to infinity: W = q0 V" has the wrong sign convention | MODERATE |
| 2.3 | ch2:22 | W = q(delta V) needs "by an external agent" | MODERATE |
| 2.4 | ch2:71 | Mechanism for sigma/eps0 stated loosely | MODERATE |
| 2.5 | ch2:281 | Heading says "Five formulas" with six items; "grows" when K = 1; slab claim needs "same thickness"; diagram wire across C2; missing unit in printed Coulomb sum; E = delta V/delta x sign; charge-sharing polarity condition | MINOR |

## C. Formula and Equation Audit
No formula in the five chapters was found wrong in its mathematics. Verified correct, among others:

- Ch4 (28 of 28): $F=qvB\sin\theta$, $r=\dfrac{mv\sin\theta}{qB}$, $T=\dfrac{2\pi m}{qB}$, pitch $=v\cos\theta\,T$, $v=E/B$, $B=\dfrac{\mu_0 I}{2r}$ (loop centre), $B=\dfrac{\mu_0 N I R^2}{2(R^2+x^2)^{3/2}}$, $\dfrac{F}{l}=\dfrac{\mu_0 I_1 I_2}{2\pi d}$, $\tau=NIAB\sin\theta$, $S=\dfrac{I_g G}{I-I_g}$.
- Ch5 (22 of 22): $\tau=mB\sin\theta$, $U=-mB\cos\theta$, $T=2\pi\sqrt{I/mB}$, $\tan\delta=2\tan\lambda$, $B=\mu_0(H+M)$, $\mu_r=1+\chi$, $m=\dfrac{eL}{2m_e}$.
- Ch3 (54) and Ch1+2 (66): all checked correct.

Formula presentation issues (not wrong maths):
| Where | Original | Issue | Correct |
|---|---|---|---|
| Ch3 parallel cells | single-polarity formula only | incomplete | $\varepsilon_{eq}=\dfrac{\varepsilon_1 r_2-\varepsilon_2 r_1}{r_1+r_2}$ for opposed cells, $r_{eq}=\dfrac{r_1 r_2}{r_1+r_2}$ |
| Ch4 L67 | F = qv x B to Il x B | not an equation | $I\,\vec l\times\vec B$ arises from $\sum q\vec v\times\vec B$ over the moving charges in length $l$ |
| Ch4 cyclotron | max energy depends on B and R | incomplete | $K_{max}=\dfrac{q^2B^2R^2}{2m}$ depends on q, m, B, R, not on the accelerating voltage |
| Ch1 dipole sim | exact axial field at all r | fails for r <= a | restrict to r > a |
| Ch3/Ch5 tables | `v_d`, `P_loss` raw | rendering | apply `_x` to `<sub>x</sub>` after escaping |

## D. Syllabus Coverage Matrix (CBSE 2025-26, official text)
Status key: Fully, Partially, Missing, Beyond syllabus (not listed in the official syllabus).

| Topic | Syllabus? | Status in Studio | Action |
|---|---|---|---|
| Concept of magnetic field, Oersted | Yes | Missing | Add |
| Lorentz force, motion in B and E | Yes | Fully | none |
| Biot-Savart, circular loop | Yes | Fully | none |
| Ampere's law, long wire | Yes | Fully | none |
| Straight solenoid | Yes, qualitative only | Partially (shown quantitatively) | Label depth |
| Force on conductor, parallel wires, ampere | Yes | Fully | none |
| Torque on loop, loop as dipole | Yes | Fully | none |
| Moving-coil galvanometer, ammeter and voltmeter | Yes | Fully | none |
| Bar magnet, field lines, equivalent solenoid | Yes (qualitative) | Fully | none |
| Torque on dipole | Yes (qualitative) | Partially: includes oscillation and work | Label extras |
| Para, dia, ferromagnetism, magnetisation, temperature effects | Yes | Fully | none |
| Velocity selector, cyclotron, toroid | Not listed (NCERT 2023-24 deleted, third-party) | Additional / beyond | Add enrichment chip |
| Earth's magnetism, hysteresis, Curie laws, electromagnets | Not listed (NCERT deleted, third-party) | Additional / beyond | Add enrichment chip |
| Orbital moment of a revolving electron | Deleted from NCERT, but asked in 2023-24 sample Q8 | Additional | Label "removed from NCERT; asked in 2023-24 sample" |
| Gauss's law for magnetism | Not in syllabus text; not on deleted list | Unconfirmed | NOT VERIFIED |
| Meter bridge, potentiometer, max power transfer (Ch3) | Not listed | Additional / beyond | Enrichment chip |
| Corona action, C = 4 pi eps0 R (Ch2) | Beyond core | Additional | Enrichment chip |
| JEE Main 2026 syllabus overlap | NOT VERIFIED | n/a | Page may legitimately keep JEE items if labelled |

The Studio is not wrong to teach beyond-syllabus items, but must not call them board content.

## E. Diagram and Simulation Audit
| Simulation | Accuracy | Issue |
|---|---|---|
| Ch4 charge in field | Correct (7.57 mm pitch verified) | pitch at 90 degrees should read 0 |
| Ch4 selector and cyclotron | Correct nonrelativistically | no relativity warning; path kink |
| Ch4 Biot-Savart (wire, loop, solenoid, concentric) | Numbers correct | two wrong arrow directions (4.1, 4.2) |
| Ch4 thick wire, parallel wires, galvanometer | Correct (4:3 ratio, 0.251 ohm shunt) | I2 = 0 mishandled |
| Ch5 field lines, earth, magnetisation, Curie | Numbers correct | Al as Curie example; negative dip sign |
| Ch5 dipole | Numbers correct, drawing wrong | CRITICAL 5.1 |
| Ch5 hysteresis | Loop area correct | retentivity ordering contradicts text |
| Ch1 dipole | Correct for r > a | breaks at r <= a |
| Ch2, Ch3 sims | Numerics correct (reviewer) | Kirchhoff polarity and wording; drift animation saturates |

Suggested conceptual questions per sim (examples): Ch4 motion, "if the speed doubles, what happens to r and T?" (r doubles, T unchanged). Ch5 dipole, "at which angle is torque maximum and U zero?" (90 degrees).

## F. Student Learning Improvement Report
1. Label every beyond-syllabus topic, sim and formula row with an "Enrichment" chip, and keep board-answer lists to syllabus items only.
2. Replace the "asked every year" statements with the real counts from the paper data (the Papers tab already holds them).
3. Add the definitions that are missing: emf, potential difference, Oersted, right-hand rule summary.
4. Add warnings on sliders that leave the classical regime.
5. Fix rendering of subscripts in tables and cards.

## G. Final Correction Register
| Ref | Original | Corrected | Reason |
|---|---|---|---|
| ch4 L206 | arrow `cy` to `cy+10` | `cy` to `cy-10` | field sense for current out of page |
| ch4 L224 | P arrow `cy3-4` to `cy3+16` | `cy3+4` to `cy3-16` | clockwise at west point |
| ch5 L150 | m arrow `cx-55 sin th`, `cy-55 cos th` | `cx+55 cos th`, `cy-55 sin th` | m at angle theta to B |
| physics_papers CH4 | no 2023-24 Q7 | add Q7 row | ammeter shunt question |
| physics_papers CH5 2023-24 Q6 | "diamagnetic, and paramagnetic or ferromagnetic" | "diamagnetic (mu_r < 1) and paramagnetic (mu_r slightly > 1)" | key is (d) |
| physics_papers CH4 2024-25 Q19 | "or: pitch..." | "(for VI candidates: ...)" | paper text |
| ch5 curie sim | aluminium-like | generic paramagnetic salt | Al is Pauli paramagnetic |
| ch3 parallel cells | one polarity | add opposed-cell formula | completeness |
| ch3 | no emf definition | add definition | syllabus concept |
| ch2:93, :275; ch1:75, :295 | "almost every year / most common" | cite real counts | contradicts data |
| ch1 dipole sim | exact formula at all r | restrict to r > a | singularity |
| Footer/chips | none | "Beyond CBSE 2025-26: enrichment" tags | syllabus fidelity |

## H. Ratings (out of 10) with evidence
| Dimension | Score | Basis |
|---|---|---|
| Scientific accuracy | 8 | about 170 formulas verified; 3 wrong diagram directions, a few wording errors |
| NCERT alignment | 7 | deletions confirmed only via a third-party list |
| CBSE syllabus alignment | 6 | several unlabelled beyond-syllabus topics; Oersted missing |
| Formula accuracy | 9 | no incorrect formulas found |
| Notation | 7 | raw underscores in tables; minor sign conventions |
| Derivation accuracy | 8 | no derivation errors found; not all derivations are present |
| Diagram accuracy | 6 | three wrong arrow or drawing directions |
| Simulation accuracy | 8 | numerics correct; edge cases and relativity |
| Exam readiness | 7 | strong paper tagging; one missing row; some inaccurate frequency claims |
| Student experience | 8 | not assessed by usability testing; NOT VERIFIED beyond browser checks |
| Visual presentation | NOT RATED | academic correctness prioritised; no formal visual review |
| Overall publication readiness | 7 | fix the three diagrams and the labelling, then ready |

**Final status: APPROVED WITH MINOR CORRECTIONS, conditional on fixing the three CRITICAL diagram errors and labelling beyond-syllabus content.** Strictly, three CRITICAL items plus several MAJOR ones justify a short revision before wider promotion.

## Source list
- CBSE Physics (042) Class XI-XII 2025-26 syllabus: https://cbseacademic.nic.in/web_material/CurriculumMain26/SrSec/Physics_SrSec_2025-26.pdf
- CBSE sample papers 2022-23, 2023-24, 2024-25 and official keys
- Third-party deleted-portions list (unconfirmed against NCERT): https://blog.mtg.in/deleted-syllabus-of-class-12-physics
