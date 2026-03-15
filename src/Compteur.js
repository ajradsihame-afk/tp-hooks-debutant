import { useReducer } from 'react';

// État initial du compteur
const initialState = { count: 0 };

// Fonction reducer : décide comment modifier l'état selon l'action reçue
function reducer(state, action) {
  switch (action.type) {
    case 'increment': // Incrémente le compteur
      return { count: state.count + 1 };
    case 'decrement': // Décrémente le compteur
      return { count: state.count - 1 };
    default:
      throw new Error(`Action non reconnue : ${action.type}`);
  }
}

// Composant compteur utilisant useReducer
function Compteur() {

  // useReducer retourne l'état actuel et une fonction dispatch pour envoyer des actions
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      {/* Affichage du compteur */}
      <p>Valeur du compteur : {state.count}</p>

      {/* Boutons pour modifier l'état via dispatch */}
      <button onClick={() => dispatch({ type: 'increment' })}>
        +1
      </button>
      <button onClick={() => dispatch({ type: 'decrement' })}>
        -1
      </button>
    </div>
  );
}

// Export du composant pour utilisation dans App.js ou autre
export default Compteur;