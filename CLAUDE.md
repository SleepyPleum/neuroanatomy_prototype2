# Neuroanatomy learning app (prototype)

A one-stop neuroanatomy web app for medical students, built to reduce "neurophobia".
Plain HTML/CSS/JavaScript, no build step: open `index.html` in a browser
(or use VS Code's Live Server extension).

## Pages (hash routes in index.html)
1. `#views`    Brain views: 3D brain (Three.js r128 from CDN) + superior/lateral/inferior/medial photos with tap-for-description labels
2. `#sections` Horizontal / coronal / sagittal real MRI slices (T1) with labels placed by MNI coordinates
3. `#tracts`   Tracts chosen by system (motor: corticospinal; sensory: dorsal column-medial lemniscus, spinothalamic), cortex -> brainstem -> spinal cord, drawn through real MRI slices at each level, with 3D localizer and medulla histology sketch
4. `#compare`  Dissected brain photo (sagittal only so far) vs real MRI T1/T2; histology slot still empty
5. `#cards`    Flashcards: tap to flip, previous/next (or swipe), shuffle, topic filter, "I knew it" / "Still learning" score and review

## Where things live in index.html
- `DATA`: every structure's name, function and clinical correlation; `DETAILS` adds location, blood supply, key facts and extra clinical notes
- `TRACT_DETAILS`: neuron chain and blood supply for each tract
- `MRI`: slices and label positions in MNI millimetres (x left-/right+, y back-/front+, z down-/up+)
- `VIEWS`, `cadaver()`: brain photos and their label positions
- `LEVELS`, `SYSTEMS`, `TRACTS`: tract positions per level, in MNI millimetres
- "3D BRAIN (Three.js)" block: loads the real brain surface from `brain-mesh.js` (made from the ICBM152 template + its FreeSurfer atlas; generated, do not hand-edit), region picking, half-brain cut, tract tube
- `flashcards.js`: the flashcard deck (`window.FLASHCARDS`); the owner fills in the cards. The page code is the "7. FLASHCARDS" block in index.html
- `lang-th.js`: Thai translation (`window.TH`) used by the EN / TH switch in the header. Anatomical names stay English with the Thai name underneath; anything missing in TH falls back to English. Static text is marked `data-i18n="key"` in index.html; dynamic text uses `tx()`, `lbl()`, `info()` and `tractInfo()`.
- `img/`: photos cropped from the original mockup (low resolution, to be replaced)
- `img/mri/`: slices rendered from the ICBM152 2009c template via TemplateFlow; keep the copyright notice in the page footer

## Working with the owner
- The owner is learning JavaScript and wants to write code themselves: explain and guide, and don't hand over finished code unless asked.
- The owner has no biology background: supply accurate neuroanatomy content (name, function, clinical correlation).
- Keep the mockup look: gray top bar, lavender background, navy headers, pale green description panel.
