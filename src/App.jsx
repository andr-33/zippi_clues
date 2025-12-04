import React, { useState } from 'react';
import SpinningLogo from './components/SpinningLogo';
import ClueReveal from './components/ClueReveal';

function App() {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSpinComplete = () => {
    setIsRevealed(true);
  };

  return (
    <div className="relative min-h-screen bg-white overflow-hidden selection:bg-primary selection:text-white">
      <SpinningLogo onSpinComplete={handleSpinComplete} />

      {isRevealed && (
        <ClueReveal clue="PERSISTENCIA" />
      )}
    </div>
  );
}

export default App;
