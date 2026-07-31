import React, { useState, useEffect } from "react"

function Recipes() {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const [sortBy, setSortBy] = useState("default")
    const [expandedState, setExpandedState] = useState({})

    useEffect(() => {
        async function loadRecipes() {
            try {
                const response = await fetch("https://www.toysroom.it/meals.php")

                if (!response.ok) {
                    throw new Error("Errore durante il caricamento dei dati")
                }

                const data = await response.json()
                setRecipes(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        loadRecipes()
    }, [])

    const toggleSection = (id, section) => {
        setExpandedState(prevState => {
            const currentSection = prevState[id]
            return {
                ...prevState,
                [id]: currentSection === section ? null : section
            }
        })
    }

    const getSortedRecipes = () => {
        const copy = [...recipes]
        if (sortBy === "asc") {
            return copy.sort((a, b) => a.title.localeCompare(b.title))
        }
        if (sortBy === "desc") {
            return copy.sort((a, b) => b.title.localeCompare(a.title))
        }
        return recipes
    }

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Caricamento...</span>
                </div>
                <h2 className="mt-3 text-muted">Caricamento dei dati...</h2>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mt-5 text-center">
                <div className="alert alert-danger" role="alert">
                    <h2>Errore: {error}</h2>
                </div>
            </div>
        )
    }

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Le Nostre Ricette</h2>

            <div className="row mb-3 justify-content-end">
                <div className="col-md-4 col-sm-6">
                    <div className="input-group">
                        <label className="input-group-text" htmlFor="sortSelect">Ordina per:</label>
                        <select 
                            id="sortSelect" 
                            className="form-select" 
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="default">Nessun ordinamento</option>
                            <option value="asc">Titolo: A-Z</option>
                            <option value="desc">Titolo: Z-A</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th scope="col" style={{ width: "5%" }}>#</th>
                            <th scope="col" style={{ width: "15%" }}>Anteprima</th>
                            <th scope="col">Ricetta</th>
                            <th scope="col">Complessità</th>
                            <th scope="col">Durata</th>
                            <th scope="col" style={{ width: "25%" }}>Azioni</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getSortedRecipes().map((r, index) => {
                            const currentActiveSection = expandedState[r.id] || null

                            return (
                                <React.Fragment key={r.id}>
                                    <tr className={currentActiveSection ? "table-active" : ""}>
                                        <th scope="row">{index + 1}</th>
                                        <td>
                                            <div style={{ height: "60px", width: "80px", overflow: "hidden", borderRadius: "5px" }}>
                                                <img 
                                                    src={r.imageUrl} 
                                                    alt={r.title} 
                                                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                                                />
                                            </div>
                                        </td>
                                        <td><strong>{r.title}</strong></td>
                                        <td>
                                            <span className={`badge ${
                                                r.complexity === 'simple' ? 'bg-success' : 
                                                r.complexity === 'challenging' ? 'bg-warning text-dark' : 
                                                r.complexity === 'hard' ? 'bg-danger' : 
                                                'bg-secondary'
                                            }`}>
                                                {r.complexity}
                                            </span>
                                        </td>
                                        <td>{r.duration} minuti</td>
                                        <td>
                                            <div className="d-flex gap-2">
                                                <button 
                                                    onClick={() => toggleSection(r.id, "ingredients")} 
                                                    className={`btn btn-sm ${currentActiveSection === 'ingredients' ? 'btn-secondary' : 'btn-primary'} shadow-sm`}
                                                >
                                                    {currentActiveSection === 'ingredients' ? "Nascondi" : "Ingredienti"}
                                                </button>

                                                <button 
                                                    onClick={() => toggleSection(r.id, "steps")} 
                                                    className={`btn btn-sm ${currentActiveSection === 'steps' ? 'btn-secondary' : 'btn-success'} shadow-sm`}
                                                >
                                                    {currentActiveSection === 'steps' ? "Nascondi" : "Procedimento"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    {currentActiveSection === "ingredients" && (
                                        <tr>
                                            <td colSpan="6" className="bg-light p-4">
                                                <div className="card card-body border-0 shadow-sm">
                                                    <h5 className="fw-bold text-primary mb-3">Info e Ingredienti</h5>
                                                    
                                                    <div className="d-flex flex-wrap gap-2 mb-3">
                                                        {r.isGlutenFree && <span className="badge bg-success">Senza Glutine</span>}
                                                        {r.isVegan && <span className="badge bg-success">Vegano</span>}
                                                        {r.isVegetarian && <span className="badge bg-success">Vegetariano</span>}
                                                        {r.isLactoseFree && <span className="badge bg-success">Senza Lattosio</span>}
                                                    </div>

                                                    {r.ingredients && r.ingredients.length > 0 ? (
                                                        <div className="text-start">
                                                            <strong className="text-secondary d-block mb-2">Ingredienti richiesti:</strong>
                                                            <ul className="list-unstyled row mb-0">
                                                                {r.ingredients.map((ing, idx) => (
                                                                    <li key={idx} className="col-md-6 mb-1">
                                                                        🔹 {ing}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ) : (
                                                        <p className="text-muted mb-0">Nessun ingrediente inserito.</p>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )}

                                    {currentActiveSection === "steps" && (
                                        <tr>
                                            <td colSpan="6" className="bg-light p-4">
                                                <div className="card card-body border-0 shadow-sm">
                                                    <h5 className="fw-bold text-success mb-3">Procedimento</h5>
                                                    {r.steps && r.steps.length > 0 ? (
                                                        <ol className="list-group list-group-numbered list-group-flush text-start">
                                                            {r.steps.map((step, idx) => (
                                                                <li key={idx} className="list-group-item bg-transparent border-0 py-2 px-0">
                                                                    <span className="ms-2">{step}</span>
                                                                </li>
                                                            ))}
                                                        </ol>
                                                    ) : (
                                                        <p className="text-muted mb-0">Nessun passaggio inserito per questa ricetta.</p>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Recipes