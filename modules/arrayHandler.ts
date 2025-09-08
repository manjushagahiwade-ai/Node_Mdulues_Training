// modules/arrayHandler.ts
export class ArrayClass {
  // Make trainees private to protect direct access
  private trainees: string[];

  constructor() {
    // Initialize with some default trainees
    this.trainees = ['Manjusha', 'Megha', 'Anupam', 'Mrunali', 'Pratik'];
  }

  // Return the full trainees array (read-only)
  getTrainees(): readonly string[] {
    return this.trainees;
  }

  // Return number of trainees
  noOfTrainees(): number {
    return this.trainees.length;
  }

  // Add new trainee at the beginning of the array
  addAtTop(trainee: string): string[] {
    this.trainees.unshift(trainee);
    return this.trainees;
  }

  // Add new trainee at the end if not exists
  addTrainee(trainee: string): string[] | string {
    if (this.trainees.includes(trainee)) {
      return 'Trainee already exists';
    }
    this.trainees.push(trainee);
    return this.trainees;
  }

  // Remove 2 trainees starting from index 2
  removeTrainee(): string[] {
    this.trainees.splice(4, 4);
    return this.trainees;
  }

  // Sort trainees alphabetically
  sortTrainee(): string[] {
    return [...this.trainees].sort();
  }
}
