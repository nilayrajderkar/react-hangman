import Hangman from './Hangman'
import HangmanWord from './HangmanWord'
import Keyboard from './Keyboard'
import wordlist from './word_list.json'
import { useState } from 'react'

function App() {
    const [hangmanWord, setHangmanWord] = useState(() => {
        return wordlist[Math.floor(Math.random() * wordlist.length)]
    })
    const [guessedLetters, setGuessedLetters] = useState<string[]>([])

    const incorrectGuesses = guessedLetters.filter(letter => !hangmanWord.includes(letter))
    const isWinner = hangmanWord.split('').every(letter => guessedLetters.includes(letter))
    const isLoser = incorrectGuesses.length >= 6

    const resetGame = () => {
        setHangmanWord(wordlist[Math.floor(Math.random() * wordlist.length)])
        setGuessedLetters([])
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '2rem',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
        }}>
            <div style={{
                maxWidth: '900px',
                margin: '0 auto',
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '3rem',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(10px)'
            }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: '0 0 0.5rem 0',
                        letterSpacing: '-0.02em'
                    }}>
                        HANGMAN
                    </h1>
                    <p style={{
                        fontSize: '1.1rem',
                        color: '#6b7280',
                        margin: '0',
                        fontWeight: '500'
                    }}>
                        Guess the word before the hangman is complete!
                    </p>
                </div>

                {/* Game Status */}
                {(isWinner || isLoser) && (
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '2rem',
                        padding: '1rem',
                        borderRadius: '12px',
                        backgroundColor: isWinner ? '#dcfce7' : '#fef2f2',
                        border: `2px solid ${isWinner ? '#22c55e' : '#ef4444'}`
                    }}>
                        <h2 style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: isWinner ? '#166534' : '#991b1b',
                            margin: '0 0 0.5rem 0'
                        }}>
                            {isWinner ? '🎉 You Won!' : '💀 Game Over!'}
                        </h2>
                        <p style={{
                            fontSize: '1.1rem',
                            color: isWinner ? '#166534' : '#991b1b',
                            margin: '0 0 1rem 0'
                        }}>
                            {isWinner ? 'Congratulations!' : `The word was: ${hangmanWord.toUpperCase()}`}
                        </p>
                        <button
                            onClick={resetGame}
                            style={{
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                color: 'white',
                                border: 'none',
                                padding: '0.75rem 2rem',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'transform 0.2s ease'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Play Again
                        </button>
                    </div>
                )}

                {/* Game Info */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2rem',
                    padding: '1rem 1.5rem',
                    background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0'
                }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '500' }}>LIVES LEFT</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b' }}>
                            {6 - incorrectGuesses.length}
                        </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: '500' }}>WRONG GUESSES</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#ef4444' }}>
                            {incorrectGuesses.length}/6
                        </div>
                    </div>
                </div>

                {/* Hangman Drawing */}
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <Hangman numberOfGuesses={incorrectGuesses.length} />
                </div>

                {/* Word Display */}
                <div style={{ marginBottom: '3rem' }}>
                    <HangmanWord word={hangmanWord} guessedLetters={guessedLetters} />
                </div>

                {/* Keyboard */}
                <div>
                    <h3 style={{
                        textAlign: 'center',
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: '#374151',
                        margin: '0 0 1.5rem 0'
                    }}>
                        Choose a letter
                    </h3>
                    <Keyboard 
                        guessedLetters={guessedLetters} 
                        hangmanWord={hangmanWord} 
                        setGuessedLetters={setGuessedLetters} 
                    />
                </div>
            </div>
        </div>
    )
}

export default App