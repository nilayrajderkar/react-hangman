interface HangmanProps {
  numberOfGuesses: number
}

function Hangman({ numberOfGuesses }: HangmanProps) {
  const maxGuesses = 6
  
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem'
    }}>
      <svg
        width="300"
        height="300"
        viewBox="0 0 300 300"
        style={{
          filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
        }}
      >
        {/* Base */}
        <rect x="50" y="250" width="200" height="10" fill="#8b5cf6" rx="5" />
        
        {/* Vertical pole */}
        <rect x="70" y="50" width="10" height="200" fill="#8b5cf6" rx="5" />
        
        {/* Top horizontal */}
        <rect x="70" y="50" width="120" height="10" fill="#8b5cf6" rx="5" />
        
        {/* Rope */}
        <rect x="180" y="50" width="3" height="30" fill="#8b5cf6" rx="2" />
        
        {/* Head */}
        {numberOfGuesses >= 1 && (
          <circle cx="181.5" cy="95" r="20" fill="none" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Body */}
        {numberOfGuesses >= 2 && (
          <line x1="181.5" y1="115" x2="181.5" y2="175" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Left arm */}
        {numberOfGuesses >= 3 && (
          <line x1="181.5" y1="135" x2="155" y2="155" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Right arm */}
        {numberOfGuesses >= 4 && (
          <line x1="181.5" y1="135" x2="208" y2="155" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Left leg */}
        {numberOfGuesses >= 5 && (
          <line x1="181.5" y1="175" x2="155" y2="205" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Right leg */}
        {numberOfGuesses >= 6 && (
          <line x1="181.5" y1="175" x2="208" y2="205" stroke="#ef4444" strokeWidth="4" />
        )}
        
        {/* Face - only show when head is drawn */}
        {numberOfGuesses >= 1 && (
          <>
            {/* Eyes */}
            <circle cx="175" cy="90" r="2" fill="#ef4444" />
            <circle cx="188" cy="90" r="2" fill="#ef4444" />
            {/* Sad mouth */}
            <path d="M 175 100 Q 181.5 105 188 100" stroke="#ef4444" strokeWidth="2" fill="none" />
          </>
        )}
      </svg>
      
      {/* Lives indicator */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        display: 'flex',
        gap: '0.5rem'
      }}>
        {Array.from({ length: maxGuesses }, (_, i) => (
          <div
            key={i}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: i < numberOfGuesses ? '#ef4444' : '#e5e7eb',
              transition: 'background-color 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default Hangman