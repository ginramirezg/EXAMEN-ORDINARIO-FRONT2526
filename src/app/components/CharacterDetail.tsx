import { Character } from "../types";

export const CharacterDetail = (params: {character: Character}) =>{
    const character = params.character

    return(
        <div className="CharacterDetail">
        <h1>{character.name}</h1>
        <p><strong>Género: </strong></p> <p>{character.gender}</p>
        <p><strong>Estado: </strong></p> <p>{character.status}</p>
        <p><strong>Especie: </strong></p> <p>{character.species}</p>
        <p><strong>ID: </strong></p> <p>{character.id}</p>
        <p><strong>Origen: </strong></p> <p>{character.origin?.name}</p>
        <p><strong>Location: </strong></p> <p>{character.location?.name}</p>
        </div>
    )
}