import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';

// Composant principal regroupant tous les exemples de hooks avancés
function App() {
  return (
    <div>
      {/* Titre principal de l'application */}
      <h1>TP Hooks Avancés – Niveau Débutant</h1>

      {/* Section : Compteur utilisant useReducer */}
      <section>
        <h2>Compteur avec useReducer</h2>
        <Compteur />
      </section>

      {/* Section : Focus sur un input avec useRef */}
      <section>
        <h2>Mettre le focus avec useRef</h2>
        <FocusInput />
      </section>

      {/* Section : Compteur de rendus du composant */}
      <section>
        <h2>Compteur de rendus</h2>
        <CompteurRendu />
      </section>

      {/* Section : Liste d’articles récupérée via useFetch */}
      <section>
        <h2>Liste d’articles avec useFetch</h2>
        <ListeArticles />
      </section>

      {/* Section : Timer avec nettoyage de l’effet */}
      <section>
        <h2>Timer avec nettoyage d’effet</h2>
        <Timer />
      </section>
    </div>
  );
}

// Export du composant principal
export default App;