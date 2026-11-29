import { favoritesRequest } from "~/App/logic/api";

export const putFavorite = (id: number) => {
  return favoritesRequest(`/api/favorites/${id}`, "PUT");
};
