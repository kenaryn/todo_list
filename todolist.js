'use strict';

import fs from 'fs';

const FILE_NAME = './tasks.json';

const loadTasks = function () {
  try {
    // Si le fichier n'existe pas, créer un tableau vide
    if (!fs.existsSync(FILE_NAME)) {
      return [];
    }

    const data = fs.readFileSync(FILE_NAME, 'utf-8');
    const parsed = JSON.parse(data);

    // Vérification de type: est-ce un tableau?
    if (Array.isArray(parsed)) {
      return parsed;
    } else {
      console.warn('Réinitialisation du fichier au format \'array\'.');
      fs.writeFileSync(FILE_NAME, '[]', 'utf8')
      return [];
    }
  } catch (err) {
    console.error('Erreur de lecture.', err.message);
    fs.writeFileSync(FILE_NAME, '[]', 'utf-8');
    return [];
    }
  }

export const readTasks = function () {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log('Aucune tâche enregistrée.')
  } else {
    console.log('\nListe des tâches :');
    tasks.forEach((item, idx) => {
      console.log(`${idx}. ${item.done === true ? '[X]' : '[ ]'} ${item.task}`);
    });
  }
}

/**
 * Ecrire dans le fichier .json en écrasant tout le contenu précédent
 * @param tasks
 */
const saveTask = function (tasks) {
  fs.writeFileSync(FILE_NAME, JSON.stringify(tasks, null, 2), 'utf-8');
}

export const addTask = function (newTask) {
  /*
  1. Lire le fichier existant
  2. Vérifier si la source de données est un tableau
  3. Ajouter la nouvelle tâche au tableau
  4. Réécrire entièrement le fichier avec le nouveau tableau
   */
  let tasks = loadTasks();

  tasks.push(newTask);
  saveTask(tasks)
  console.log(`Nouvelle tâche ajoutée : ${newTask.task}`);
}

export const displayMenu = function () {
  console.log(
    `\n=== Gestionnaire de Tâches (To-Do List) ===
    1. Ajouter une tâche
    2. Voir les tâches
    3. Quitter`
  );
}