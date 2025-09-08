// modules/main.ts

import { scheduleTask } from './scheduler.js';

export function startTask(): void {
  const task = 'Process data';

  scheduleTask(task, () => {
    console.log(`Task completed: ${task}`);
  });
}
