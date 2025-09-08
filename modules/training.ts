// modules/training.ts

export const training = {
  traineeName: '',
  duration: '',
  noOfModules: 0,
  moduleList: [] as string[],

  trainingStatus(callback: Function): string {
    return callback(this.moduleList);
  }
};
