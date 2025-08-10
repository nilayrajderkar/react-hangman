interface HangmanWordProps {
    guessedLetters: string[]
    word: string
}

function HangmanWord({ guessedLetters, word }: HangmanWordProps) {
    return (
        <div style={{
            display: "flex",
            gap: "0.5rem",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            padding: "2rem",
            minHeight: "120px"
        }}>
            {word.split("").map((letter, index) => {
                const isGuessed = guessedLetters.includes(letter)
                return (
                    <div
                        key={index}
                        style={{
                            width: "60px",
                            height: "80px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "2.5rem",
                            fontWeight: "700",
                            textTransform: "uppercase",
                            fontFamily: "Inter, sans-serif",
                            color: isGuessed ? "#1e293b" : "transparent",
                            borderBottom: "4px solid #8b5cf6",
                            borderRadius: "8px",
                            background: isGuessed 
                                ? "linear-gradient(135deg, #f8fafc, #e2e8f0)" 
                                : "transparent",
                            boxShadow: isGuessed 
                                ? "0 4px 12px rgba(139, 92, 246, 0.15)" 
                                : "none",
                            transition: "all 0.3s ease",
                            transform: isGuessed ? "translateY(-4px)" : "translateY(0)",
                            position: "relative"
                        }}
                    >
                        {letter}
                        {isGuessed && (
                            <div style={{
                                position: "absolute",
                                top: "-8px",
                                right: "-8px",
                                width: "20px",
                                height: "20px",
                                background: "#22c55e",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "12px",
                                color: "white",
                                fontWeight: "600"
                            }}>
                                ✓
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default HangmanWord