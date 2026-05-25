import { Character } from "@/app/types";
import Link from "next/link";

export const CharacterCard = (params: { character: Character }) => {
  const character = params.character

  return (
    <Link href={`/character/${character.id}`}>

      <div className="CharacterCard">
        <img src={character.image} alt={character.name} />

        <h3>{character.name}</h3>

        <p>
          <strong>Estado: </strong>
          {character.status}
        </p>

        <p>
          <strong>Género: </strong>
          {character.gender}
        </p>
      </div>
      
    </Link>
  );
};