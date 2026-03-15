import { useRef } from 'react';

// Composant qui permet de mettre automatiquement le focus sur un champ input
function FocusInput() {

  // Création d'une référence pour accéder directement à l'élément DOM
  const inputRef = useRef(null);

  // Fonction appelée lors du clic sur le bouton
  // Elle met le focus sur l'input grâce à la référence
  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.focus(); // Focus sur l'élément input
    }
  };

  return (
    <div>
      {/* Champ texte avec référence */}
      <input ref={inputRef} placeholder="Tapez votre texte ici..." />

      {/* Bouton pour déclencher le focus */}
      <button onClick={handleClick}>
        Mettre le focus
      </button>
    </div>
  );
}

// Export du composant pour l'utiliser dans App.js ou ailleurs
export default FocusInput;