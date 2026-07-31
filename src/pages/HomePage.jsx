import { useNavigate } from "react-router"

function HomePage() {

    const navigate = useNavigate()

    return (
        <div className="container my-5">
            <div className="p-5 mb-4 bg-light rounded-3 text-center border shadow-sm">
                <div className="container-fluid py-5">
                    <h1 className="display-4 fw-bold text-primary">
                        Benvenuti in React Ricette
                    </h1>
                    <p className="col-md-8 fs-4 mx-auto text-muted mt-3">
                        Scopri un mondo di ricette deliziose, facili da preparare e spiegate passo dopo passo. 
                        Trova l'ispirazione per il tuo prossimo pranzo o cena!
                    </p>
                    <button onClick={() => navigate("/recipes")} className="btn btn-primary btn-lg mt-4 px-5 py-3 shadow" type="button">
                        Sfoglia le Ricette
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HomePage