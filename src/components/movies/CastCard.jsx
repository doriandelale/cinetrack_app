import { imgUrl } from '../../services/tmdb';

function CastCard({ actor }) {

    return (

         <div className="bg-gray-900 rounded-xl overflow-hidden w-32 flex-shrink-0">
             <img

                src={imgUrl(actor.profile_path, 'w185')}

                alt={actor.name}
                className="w-full h-40 object-cover"
            />
             <div className="p-2">
                <p className="text-gray-200 text-xs font-semibold truncate">{actor.name}</p>
                <p className="text-gray-500 text-xs truncate">{actor.character}</p>
            </div>

        </div>


    );
}

export default CastCard;