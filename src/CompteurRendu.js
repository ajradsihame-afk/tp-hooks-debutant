import { useRef, useEffect } from 'react';

// Composant qui compte combien de fois il a été rendu
function CompteurRendu() {

  // useRef permet de conserver une valeur entre les rendus
  const compteur = useRef(0);

  // useEffect s'exécute après chaque rendu du composant
  useEffect(() => {
    compteur.current += 1; // Incrémente le compteur à chaque rendu
    console.log(`Le composant a été rendu ${compteur.current} fois.`);
  });

  return (
    <div>
      {/* Indication pour l'utilisateur de regarder la console */}
      Regardez la console pour suivre le nombre de rendus de ce composant.
    </div>
  );
}

// Export du composant pour l'utiliser dans App.js ou ailleurs
export default CompteurRendu;