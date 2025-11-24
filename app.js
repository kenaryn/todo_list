'use strict';

import { readTasks, addTask, displayMenu } from './todolist.js';
import * as readline from "node:readline";

/**
 * Fonction utilitaire pour poser une question à la Promise
 * @returns {Promise<Awaited<*>>}
 */
const question = (rl, query) => {
  return Promise.resolve(rl.question(query));
}

/**
 * Les 2 appels à `await question()` suspendent la boucle
 * NodeJS attend l'évènement de frappe au clavier + pression sur Enter
 * `await` rend la main au gestionnaire d'évènements à chaque itération
 * @returns {Promise<void>}
 */
const main = async () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  try {
    while (true) {
      displayMenu();

      const userMenu = await question(rl, 'Choisissez une option : ');
      const choice = parseInt(userMenu, 10);

      switch (choice) {
        case 1:
          const taskText = await question(rl, 'Entrez une nouvelle tâche : ');
            const newTask = {
              task: taskText.trim(),
              done: false
            };
            addTask(newTask);
          break;

        case 2:
          readTasks();
          break;

        case 3:
          console.info('Fermeture du programme');
          rl.close();
          return;  // leave the loop and ends naturally the program

        default:
          console.log('Option invalide.');
      }
    }
    // Ferme proprement l'interface pour libérer les ressources
  } finally {
    rl.close();
  }
}

/*
 Démarrer l'application.
 `console.error` sans () est une référence à la fonction.
 Elle n'est invoquée que lorsque la méthode `catch()` est appelée.
 L'erreur passée en argument est pour le moment undefined, donc aucun intérêt à l'écrire explicitement, cela évite la forme verbeuse : `.catch(err => console.error(err))`
*/
main().catch(console.error);
