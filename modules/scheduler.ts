
export function scheduleTask(task: string, callback: () => void): void {
  console.log(`Task scheduled: ${task}`);
  setTimeout(() => {
    console.log(`Executing task: ${task}`);
    callback();
  }, 2000);
}
