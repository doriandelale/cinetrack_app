import { Link } from 'react-router-dom';

function EmptyState({ message = 'Aucun resultat', linkTo, linkLabel }) {

    return (

        <div className="flex flex-col items-center justify-center py-20 text-gray-500">

            <p className="text-lg mb-4">{message}</p>

            {linkTo && (

                <Link to={linkTo} className="text-cyan-400 hover:text-cyan-300 underline">

                    {linkLabel}
                </Link>
            )}
        </div>
    );
}

export default EmptyState;