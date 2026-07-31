import { Link } from "react-router"

function PageNotFound() {
    return (
        <div className="container mt-5 text-center">
            <div className="p-5 bg-light rounded-3 shadow-sm">
                <h1 className="display-1 fw-bold text-danger">404</h1>
                <h2 className="mb-3">Pagina Non Trovata</h2>
                <p className="lead text-muted mb-4">
                    La ricetta o la pagina che stai cercando non esiste o è stata spostata.
                </p>
                <Link to="/" className="btn btn-primary px-4 shadow-sm">
                    Torna alla Home
                </Link>
            </div>
        </div>
    )
}

export default PageNotFound