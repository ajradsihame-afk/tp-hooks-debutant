import { useState, useEffect } from 'react';

// Composant Timer qui compte les secondes écoulées depuis son affichage
function Timer() {

  // State pour stocker le nombre de secondes écoulées
  const [secondes, setSecondes] = useState(0);

  // useEffect pour gérer l'intervalle qui incrémente le compteur chaque seconde
  useEffect(() => {
    // Crée un intervalle toutes les 1000ms (1 seconde)
    const intervalId = setInterval(() => {
      setSecondes((prev) => prev + 1); // Incrémente le compteur de manière sûre
    }, 1000);

    // Nettoyage de l'intervalle lorsque le composant est démonté
    return () => clearInterval(intervalId);
  }, []); // [] signifie que l'effet ne s'exécute qu'une seule fois au montage

  return (
    <p>
      Temps écoulé : {secondes} seconde{secondes > 1 ? 's' : ''}
    </p>
  );
}

// Export du composant pour l'utiliser dans App.js ou ailleurs
export default Timer;