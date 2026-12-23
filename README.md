# RoboCoach with Riley

Open the [interactive demo](https://bujinwang.github.io/robocoach-riley-demo/) or the [71-screen gallery](https://bujinwang.github.io/robocoach-riley-demo/Compare.html). For offline use, open **RoboCoach.html** in a modern browser. The participant demo works offline without installation. Use **Explore demo** to select a role or work area. Open **Compare.html** to place the original and redesigned screens side by side.

The original Dev2 captures remain in the separate sibling directory `../dev2-page-review-2026-12-18/screenshots/`. For offline comparison, keep the two folders together. On the hosted gallery, use the original screenshots folder picker to view your local captures alongside the redesigns. The reference files stay in your browser. The redesigned screens, role previews and Riley interactions are available without that directory.

## Three paths to try

1. **A change at work**. Select **What changed today?** on My day. Check the change against the schedule and Maya’s message. Ask Riley for a draft confirming the station. Edit it and review who it is for. Practice messages never leave the page.
2. **Returning to a task**. Choose **Continue task**, then **Riley, explain this step** and **One instruction at a time**. Move through the instructions. Only the participant marks a step done. Try **Take a break**, resume and go back one step.
3. **Working without Riley**. Use Settings to switch off assistance, hide pictures or enlarge text. In Schedule, change the demo data between an assigned shift, no shift and an unavailable schedule. Compare the options for getting human help.

## Design scope

The participant home, schedule, messages, check-in and display settings form one working example, with an added practice task. Other roles and modules show proposed layouts and selected interactions, including a sample station check, linked quality-control choices and duplicate folder recovery. They do not reproduce every original control, permission or backend operation. Switching previews is a design tool. It does not grant access to a real system.

The date, task progress, station change and names are fictional. The original dashboard was empty. Populating a sample shift makes it possible to try the proposed transitions. The practice checklist draws on section 8 of the supplied TN Digitization Manual V3 and is only an abbreviated example. Use the approved procedure for real work.

Riley offers predefined replies that depend on the screen, current task step and schedule scenario. No live AI service, camera, login, messaging service or external API is used. The demo uses a static Riley illustration from the supplied RoboCoach frontend and an original task illustration. It stores display preferences, contact choice, schedule scenario and practice progress in this browser where storage is available. Check-in responses, drafts and chat stay in page memory. Use **Settings → Reset this demo** to start over.

## Checks and limitations

- Opened all 71 redesigned states plus My tasks and Explore demo in Chromium at 320, 390, 1024 and 1440 CSS pixels. Checked main containers for horizontal overflow. Rechecked 8 screens with larger text and stronger contrast at five widths.
- Loaded all 71 original images and all 71 matching redesigned captures. Tested the participant flows above, the offline and empty states, duplicate folder correction, dependent choices and local-only message review.
- Selected axe-core checks for WCAG A and AA returned no reported violations in the 15 tested views. See output/results.json. Automated checks do not establish accessibility conformance.
- The prototype has not been tested with autistic participants or with a screen reader. Before implementation, invite participants to try locating the changed station, returning after a break and declining AI assistance. Ask what should stay visible and what information they would want to share with a coach.

## Source

Use Node.js and run `npm ci --prefix output`, then `node make.cjs` to rebuild the single-file demo. The Playwright checks and preview capture scripts under output use Chromium and the original sibling image directory. Run `node output/test.cjs` for checks and `node output/export.cjs` for the comparison gallery. Font and icon license text is included in the demo.
