import bcrypt from 'bcryptjs';

// Comptes de démonstration (mots de passe hachés au démarrage).
let users = [
  { id: 1, nom: 'Admin', email: 'admin@univ.tn', motDePasse: 'admin123', role: 'admin' },
  { id: 2, nom: 'Sarra', email: 'sarra@univ.tn', motDePasse: 'sarra123', role: 'etudiant' },
  { id: 3, nom: 'Ahmed', email: 'ahmed@univ.tn', motDePasse: 'ahmed123', role: 'etudiant' },
  { id: 4, nom: 'Yasmine', email: 'yasmine@univ.tn', motDePasse: 'yasmine123', role: 'etudiant' },
  { id: 5, nom: 'Mehdi', email: 'mehdi@univ.tn', motDePasse: 'mehdi123', role: 'etudiant' },
].map(({ motDePasse, ...u }) => ({ ...u, hash: bcrypt.hashSync(motDePasse, 8) }));

let nextId = 6;

/** Retire le hash avant d'envoyer l'utilisateur au client. */
export const publicUser = ({ hash, ...u }) => u;

export const findByEmail = (email) =>
  users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());

export const findById = (id) => users.find((u) => u.id === id);

export const create = ({ nom, email, motDePasse }) => {
  const user = {
    id: nextId++,
    nom,
    email,
    role: 'etudiant',
    hash: bcrypt.hashSync(motDePasse, 8),
  };
  users.push(user);
  return user;
};

export const verifierMotDePasse = (user, motDePasse) =>
  bcrypt.compareSync(motDePasse, user.hash);
