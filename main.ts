import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText = `No gear; gentle, stop if sharp pain.
Day 1 10:30 4m: sit tall; chin tuck 5x3s; shoulder rolls 8 back/8 fwd; neck stretch 15s/side; far gaze 20s; in 4/out 6 x4.
Day 2 11:00 4m: stand; calf raises 12 slow; hands-behind-back chest stretch 20s; hip hinge 8; palm eyes 20s; box breath 4-4-4-4 x3.
Day 3 15:00 5m: wrist circles 8/way; finger spread/squeeze 10; forearm stretch 15s/side; seated twist 15s/side; 20-20-20 eyes; in 4/out 6 x4.
Day 4 10:00 4m: ankle pumps 15; seated knee lifts 8/side; glute squeeze 5x5s; shoulder-blade squeeze 8x3s; far gaze 20s; in 4/out 6 x4.
Day 5 14:30 5m: march in place 60s; side bend 15s/side; wall chest stretch 20s/side; chin tuck 5; blink, far gaze 20s; in 4/out 6 x4.
Day 6 11:30 4m: neck half-circles 4/way; trap stretch 15s/side; seated cat-cow 6; wrist stretch 15s/side; 20-20-20 eyes; in 4/out 6 x4.
Day 7 16:00 5m: walk in place 60s; calf stretch 20s/side; hip-flexor stretch at desk 20s/side; feet flat, ribs down, chin tuck 5; far gaze 20s; in 4/out 6 x4.`;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry.txt must be 1-1000 characters; got ${length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry.txt must not be only whitespace");
  }
  for (let day = 1; day <= 7; day += 1) {
    if (!text.includes(`Day ${day} `)) {
      throw new Error(`entry.txt is missing Day ${day}`);
    }
  }
  if (!text.includes("No gear")) {
    throw new Error("entry.txt must state that no gear is needed");
  }
}

validateEntry(entryText);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
console.log(`Wrote entry.txt (${[...entryText].length} chars) to ${outputDir}`);
