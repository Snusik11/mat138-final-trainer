import { ROADMAP_ORDER, ROADMAP_PHASES, TASKS_META } from './tasksMeta.js';
import { task1Data } from './tasks/task1.js';
import { task2Data } from './tasks/task2.js';
import { task3Data } from './tasks/task3.js';
import { task4Data } from './tasks/task4.js';
import { task5Data } from './tasks/task5.js';
import { task6Data } from './tasks/task6.js';
import { task7Data } from './tasks/task7.js';
import { task8Data } from './tasks/task8.js';

export const TASKS_DATA = {
  1: { ...TASKS_META[1], ...task1Data },
  2: { ...TASKS_META[2], ...task2Data },
  3: { ...TASKS_META[3], ...task3Data },
  4: { ...TASKS_META[4], ...task4Data },
  5: { ...TASKS_META[5], ...task5Data },
  6: { ...TASKS_META[6], ...task6Data },
  7: { ...TASKS_META[7], ...task7Data },
  8: { ...TASKS_META[8], ...task8Data },
};

export const ALL_PROBLEMS = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => TASKS_DATA[n].problems);

export const VARIANT_0_PROBLEMS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) =>
  TASKS_DATA[n].problems.find((p) => p.isVariant0)
);

export { ROADMAP_ORDER, ROADMAP_PHASES, TASKS_META };
