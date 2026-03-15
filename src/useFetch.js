import { useState, useEffect } from 'react';

// Hook personnalisé pour effectuer une requête fetch et gérer l'état
function useFetch(url) {

  // State pour stocker les données récupérées
  const [data, setData] = useState(null);

  // State pour indiquer si le chargement est en cours
  const [chargement, setChargement] = useState(true);

  // State pour stocker les éventuelles erreurs
  const [erreur, setErreur] = useState(null);

  // useEffect pour lancer la requête à chaque changement de l'URL
  useEffect(() => {
    setChargement(true); // Démarre le chargement

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }
        return response.json();
      })
      .then((donnees) => setData(donnees)) // Stocke les données dans le state
      .catch((err) => setErreur(err))      // Capture les erreurs éventuelles
      .finally(() => setChargement(false));  // Termine le chargement
  }, [url]);

  // Retourne les trois états : données, chargement et erreur
  return { data, chargement, erreur };
}

export default useFetch;