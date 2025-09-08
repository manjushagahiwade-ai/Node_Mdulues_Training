// index.ts

import { createInterface } from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

import { add } from './modules/myfirstModule.js';
import { StringClass } from './modules/stringHandler.js';
import { ArrayClass } from './modules/arrayHandler.js';
import { ObjectClass } from './modules/objectHandler.js';
import { startTask } from './modules/main.js';

async function assignment1() {
  console.log('Assignment 1: Add(5, 3) =', add(5, 3));
}

async function assignment4(rl: ReturnType<typeof createInterface>) {
  const userInput = await rl.question('Enter a string: ');
  const result = StringClass.nameHandler(userInput);
  console.log('Result Array:', result);
}

function assignment5() {
  const arr = new ArrayClass();
  console.log('Initial:', arr.getTrainees());
  console.log('Count:', arr.noOfTrainees());
  console.log('Add at top:', arr.addAtTop('Rutvik'));
  console.log('Add new:', arr.addTrainee('Sharayu'));
  console.log('Add existing:', arr.addTrainee('Shubhangi'));
  console.log('Remove:', arr.removeTrainee());
  console.log('Sorted:', arr.sortTrainee());
}

function assignment6() {
  const obj = new ObjectClass();
  obj.startTraining('Full Stack Development');
  console.log('Added:', obj.newModule('Python'));
  console.log('Added:', obj.newModule('Javascript'));
  console.log('Added:', obj.newModule('TypeScript'));
}

async function assignment7() {
  startTask(); // calls scheduler, prints result after 2 seconds
}

async function main() {
  const rl = createInterface({ input, output });

  while (true) {
    console.log('\n***************MENU*****************');
    console.log('1. Add Numbers');
    console.log('2. String Handler');
    console.log('3. Array Handler');
    console.log('4. Object Handler');
    console.log('5. Scheduler Task');
    console.log('6. Exit');
    console.log('************************');

    const choice = await rl.question('Enter your choice: ');

    switch (choice.trim()) {
      case '1':
        await assignment1();
        break;
      case '2': 
        await assignment4(rl);
        break;
      case '3': 
        assignment5(); 
        break;
      case '4': 
        assignment6(); 
        break;
      case '5': 
        await assignment7(); 
        break;
      case '6':
        rl.close();
        console.log('Goodbye!');
        return;
      default:
        console.log('Invalid choice. Try again.');
    }
  }
}

main().catch(console.error);
