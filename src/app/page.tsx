"use client";

import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { Character } from "./types";
import { getCharacters } from "@/app/lib/utils";
import { CharacterList } from "./components/CharacterList";
import { FilterComponent } from "./components/FIlterComponent";
import { Pagination } from "./components/Pagination";
import "./page.css";

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [name, setName] = useState<string>("");
  const [searchName, setSearchName] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    setPage(1);
  }, [searchName, gender, status]);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCharacters(page, searchName, gender, status);

        setCharacters(data.results);
        setTotalPages(data.info.pages);
      } catch (e) {
        const error = e as AxiosError; 
        

        if (error.message === "There is nothing here") {
          setCharacters([]);
          setTotalPages(1);
          setError("No existen resultados con esos filtros");
        } else {
          setError("Error al cargar los personajes");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page, searchName, gender, status]);

  return (
    <main className="Home">
      <h1>Rick and Morty</h1>

      <FilterComponent
        name={name}
        setName={setName}
        searchName={searchName}
        setSearchName={setSearchName}
        gender={gender}
        setGender={setGender}
        status={status}
        setStatus={setStatus}
      />

      {loading && <p>Cargando personajes...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && characters.length === 0 && (
        <p>No existen resultados</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterList characters={characters} />

          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        </>
      )}
    </main>
  );
}