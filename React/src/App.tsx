import axios from "axios";
import { useState, useEffect } from "react";

const style = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(225px, 1fr))",
    gap: "1rem",
};

export function App() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState("");

    const filteredMovies = movies.filter((movie) =>
        movie.title?.toLowerCase().includes(title.trim().toLowerCase())
    );

    const getMovies = async () => {
        try {
            const apiKey = import.meta.env.VITE_TMOB_API_KEY;

            if (!apiKey) {
                throw new Error("Missing VITE_TMOB_API_KEY environment variable");
            }

            const res = await axios.get("https://api.themoviedb.org/3/discover/movie",
                { params: { api_key: apiKey } }
            );

            setMovies(res.data.results || []);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        getMovies();
    }, []);

    return (
        <section className="bg2">
            <div className="fxc">
                <h3>Movies App</h3>

                <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="search title..."
                />

                <button>Logout</button>
            </div>

            <main className="p1" style={style}>
                {filteredMovies.map((data) =>
                    data.poster_path ? (
                        <div key={data.id}>
                            <img
                                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                                alt={data.title || "Movie poster"}
                                style={{ width: "100%" }}
                            />
                        </div>
                    ) : null
                )}
            </main>
        </section>
    );
}