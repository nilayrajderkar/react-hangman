import key_list from './key_list.json'
import styles from './Keyboard.module.css'

interface KeyboardProps {
  guessedLetters: string[]
  hangmanWord: string
  setGuessedLetters: React.Dispatch<React.SetStateAction<string[]>>
}

function Keyboard({ guessedLetters, hangmanWord, setGuessedLetters }: KeyboardProps) {
  const handleGuess = (key: string) => {
    //if key is pressed, it should be disabled
    // if key is present in hangman word, it should show up in the HangmanWord component, and key - green
    // if key is not present in hangman word, it should appear with color red

    // Don't allow duplicate guesses
    if (guessedLetters.includes(key)) {
      return
    }

    // Add the guessed letter to the list
    setGuessedLetters([...guessedLetters, key])
  }

  return (
    <div className={styles.keyboardContainer}>
        {key_list.map((key) => {
          const isGuessed = guessedLetters.includes(key)
          const isCorrect = hangmanWord.includes(key)
          
          return (
            <button 
              key={key} 
              className={styles.btn} 
              onClick={() => handleGuess(key)}
              disabled={isGuessed}
              style={{
                background: isGuessed 
                  ? (isCorrect 
                      ? 'linear-gradient(135deg, #dcfce7, #bbf7d0)' 
                      : 'linear-gradient(135deg, #fef2f2, #fecaca)')
                  : 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                color: isGuessed 
                  ? (isCorrect ? '#166534' : '#991b1b') 
                  : '#374151',
                borderColor: isGuessed 
                  ? (isCorrect ? '#22c55e' : '#ef4444') 
                  : '#e2e8f0',
                boxShadow: isGuessed 
                  ? (isCorrect 
                      ? '0 4px 12px rgba(34, 197, 94, 0.2)' 
                      : '0 4px 12px rgba(239, 68, 68, 0.2)')
                  : '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
            >
                {key}
            </button>
          )
        })}
    </div> 
  )
}

export default Keyboard