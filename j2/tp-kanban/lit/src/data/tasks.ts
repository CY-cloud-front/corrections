export type Status = 'todo' | 'doing' | 'done';

export type Task = {
  id: number;
  title: string;
  tag: string;
  assignee: string;
  status: Status;
};

// What a card sends to ask for a move: -1 for the previous column, 1 for the next one
export type MoveDetail = { id: number; direction: -1 | 1 };

export const tasks: Task[] = [
  { id: 1, title: 'Maquette accueil', tag: 'Design', assignee: 'Lina', status: 'todo' },
  { id: 2, title: 'Formulaire de contact', tag: 'Front', assignee: 'Ada', status: 'todo' },
  { id: 3, title: 'Lien cassé dans le footer', tag: 'Bug', assignee: 'Malik', status: 'todo' },
  { id: 4, title: 'API des commentaires', tag: 'Back', assignee: 'Malik', status: 'doing' },
  { id: 5, title: 'Menu mobile', tag: 'Front', assignee: 'Ada', status: 'doing' },
  { id: 6, title: 'Choix des couleurs', tag: 'Design', assignee: 'Lina', status: 'done' },
  { id: 7, title: 'Page de connexion', tag: 'Front', assignee: 'Ada', status: 'done' },
];

// Choices offered by the form and the filter
export const tags = ['Design', 'Front', 'Back', 'Bug'];
export const people = ['Ada', 'Lina', 'Malik'];

// What the form sends to create a task
export type NewTask = Pick<Task, 'title' | 'tag' | 'assignee'>;
