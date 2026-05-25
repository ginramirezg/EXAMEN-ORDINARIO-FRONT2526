

import { SearchAPI } from "./api";
import { APIRickMorty, Character } from "@/app/types";

export const getCharacters = async (
  page: number,
  name: string,
  gender: string,
  status: string
): Promise<APIRickMorty> => {
  const response = await SearchAPI.get<APIRickMorty>("character", {
    params: {
      page: page,
      name: name || undefined,
      gender: gender || undefined,
      status: status || undefined,
    },
  });

  return response.data;
};

export const getCharacterById = async (id: string): Promise<Character> => {
  const response = await SearchAPI.get<Character>(`character/${id}`);

  return response.data;
};