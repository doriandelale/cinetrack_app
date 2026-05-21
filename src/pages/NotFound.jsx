import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-gray-400">
            <h1 className="text-6xl font-bold text-cyan-400 mb-4">404</h1>
            <p className="text-xl mb-6">Page introuvable</p>
            <Link to="/" className="text-cyan-400 hover:text-cyan-300 underline">
                Retour a l'accueil
            </Link>
        </div>
    );
}

export default NotFound;