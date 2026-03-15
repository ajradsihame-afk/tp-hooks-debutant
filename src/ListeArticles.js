import useFetch from './useFetch';

// Composant qui affiche une liste d'articles récupérés depuis une API
function ListeArticles() {

  // Utilisation du hook personnalisé pour récupérer les données
  const { data, chargement, erreur } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  // Affichage pendant le chargement
  if (chargement) return <p>Chargement des articles en cours...</p>;

  // Affichage en cas d'erreur
  if (erreur) return <p>Erreur lors du chargement : {erreur.message}</p>;

  // Affichage de la liste des articles
  return (
    <ul>
      {data.map((article) => (
        <li key={article.id}>
          {article.title} {/* Titre de chaque article */}
        </li>
      ))}
    </ul>
  );
}

// Export du composant pour l'utiliser dans App.js ou ailleurs
export default ListeArticles;