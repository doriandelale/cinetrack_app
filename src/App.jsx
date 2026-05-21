import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Discover from './pages/Discover';
import Search from './pages/Search';
import MovieDetail from './pages/MovieDetail';
import Watchlist from './pages/Watchlist';
import Compare from './pages/Compare';
import NotFound from './pages/NotFound';

function App() {
    return (
        <div className="min-h-screen bg-gray-950 text-gray-200 flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<Discover />} />
                    <Route path="/recherche" element={<Search />} />
                    <Route path="/film/:id" element={<MovieDetail />} />
                    <Route path="/ma-liste" element={<Watchlist />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;