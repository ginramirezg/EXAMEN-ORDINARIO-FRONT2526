"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { Character } from "@/app/types";
import { getCharacterById } from "@/app/lib/utils";
import { CharacterDetail } from "@/app/components/CharacterDetail";


export default function CharacterPage() {
  const params = useParams();
  const router = useRouter();

  const [character, setCharacter] = useState<Character>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCharacterById(params.id as string);

        setCharacter(data);
      } catch (e) {
        const error = e as AxiosError;
        setError("Error al cargar el personaje");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchCharacter();
    }
  }, [params.id]);

  return (
    <main className="Home">
      <button onClick={() => router.back()}>Volver</button>

      {loading && <p>Cargando personaje...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && character && (
        <CharacterDetail character={character} />
      )}
    </main>
  );
}