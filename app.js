'use strict';

import { readTasks, addTask, displayMenu } from './todolist.js';
import * as readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const askForOption = function () {
  displayMenu();

  rl.question('Choisissez une option : ', (userMenu) => {

    switch (parseInt(userMenu)) {
      case 1:
        rl.question('Entrez une nouvelle tâche : ', (userNewTask) => {
          const nouvelleTache = {
            task: userNewTask.trim(),
            done: false
          };
          addTask(nouvelleTache);
          askForOption();
        });
        break;

      case 2:
        readTasks();
        askForOption();
        break;

      case 3:
        console.info('Fermeture du programme');
        rl.close();
        process.exit(0);
        break;

      default:
        console.log('Option invalide.');
        askForOption();
    }
  });
}

askForOption();
