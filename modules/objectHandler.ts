import { training } from './training.js';

export class ObjectClass {
  // Initializes training object and prints its content
  startTraining(task: string): void {
    console.log(`Task: ${task}`);

    training.traineeName = 'John Doe';
    training.duration = '4 Weeks';
    training.noOfModules = 3;
    training.moduleList = []; // reset in case of re-run

    console.log('Training Details:', training);
  }

  // Add new module and check if training is complete
  newModule(module: string): string[] | string {
    training.moduleList.push(module);

    if (training.moduleList.length === training.noOfModules) {
      return training.trainingStatus(() => {
        return 'Training Done Successfully with Modules';
      });
    }

    return training.moduleList;
  }
}
