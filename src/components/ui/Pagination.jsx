function Pagination({ page, totalPages, onPageChange }) {

    return (

        <div className="flex justify-center items-center gap-4 py-8">

            <button

                onClick={() => onPageChange(page - 1)}

                disabled={page === 1}

                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-700 transition"
            >

                Precedent

            </button>

            <span className="text-gray-400 text-sm">Page {page} / {totalPages}</span>
            <button

                onClick={() => onPageChange(page + 1)}

                disabled={page === totalPages}

                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-700 transition"
            >
                Suivant
            </button>
        </div>
    );
}

export default Pagination;