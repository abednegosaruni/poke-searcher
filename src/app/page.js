"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!search.trim()) {
      setPokemon(null);
      setErrorMessage("");
      return;
    }

    const fetchPokemon = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
        );

        if (!response.ok) {
          throw new Error("Pokémon not found!");
        }

        const data = await response.json();
        setPokemon(data);
      } catch (error) {
        setPokemon(null);
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchPokemon();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-900 text-white flex items-center justify-center p-6">

      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-transparent">
            Poké Searcher
          </h1>

          <p className="text-gray-300 mt-4 text-lg">
            Search Pokémon instantly
          </p>

        </div>

        <div className="flex justify-center mb-8">

          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-2xl px-6 py-4 rounded-2xl bg-slate-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
          />

        </div>

        {isLoading && (
          <div className="text-center py-10">
            <p className="text-yellow-300 text-xl">
              Loading Pokémon...
            </p>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 text-center p-4 rounded-2xl">
            {errorMessage}
          </div>
        )}

        {pokemon && !isLoading && (

          <div className="bg-slate-900/70 border border-gray-700 rounded-3xl p-8">

            <div className="flex flex-col md:flex-row items-center gap-10">

              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-6 rounded-full">

                <img
                  src={
                    pokemon.sprites.other["official-artwork"]
                      .front_default
                  }
                  alt={pokemon.name}
                  className="w-64 h-64 object-contain"
                />

              </div>

              <div className="flex-1 text-center md:text-left">

                <h2 className="text-5xl font-bold capitalize">
                  {pokemon.name}
                </h2>

                <div className="grid grid-cols-2 gap-5 mt-8">

                  <div className="bg-slate-800 p-5 rounded-2xl text-center">

                    <h3 className="text-3xl font-bold text-yellow-400">
                      {pokemon.height}
                    </h3>

                    <p className="text-gray-400">
                      Height
                    </p>

                  </div>

                  <div className="bg-slate-800 p-5 rounded-2xl text-center">

                    <h3 className="text-3xl font-bold text-yellow-400">
                      {pokemon.weight}
                    </h3>

                    <p className="text-gray-400">
                      Weight
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </main>
  );
}