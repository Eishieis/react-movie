
function Header() {
    return (
        <header style={{
            background: "linear-gradient(135deg, #174d2b, #2e7d32, #43a047)",
            color: "white",
            padding: "25px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
        }}>
            <img
                src="/logoorig.png"
                alt="Fresh Potatoes Logo"
                style={{
                    width: "75px",
                    height: "75px",
                    objectFit: "contain",
                    borderRadius: "15px"
                }}
            />

            <div>
                <h1 style={{
                    fontSize: "32px",
                    fontWeight: "800",
                    margin: "0",
                    letterSpacing: "1px"
                }}>
                    FreshPotatoes
                </h1>

                <p style={{
                    fontSize: "14px",
                    margin: "5px 0 0",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    opacity: "0.9"
                }}>
                    A film collection for Movie Lovers 
                </p>
            </div>
        </header>
    )
}

export default Header
