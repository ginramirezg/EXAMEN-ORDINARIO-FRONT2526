import { Character } from "../types";
import { CharacterCard } from "./CharacterCard";

export const CharacterList = (params: {characters: Character[]}) =>{
    const characters = params.characters

    return(
        <div className = "CharacterList">
            {characters.map((ch)=>(
                <div key={ch.id}>
                    <CharacterCard character={ch}/>
                </div>
            ))}

        </div>
    )
}