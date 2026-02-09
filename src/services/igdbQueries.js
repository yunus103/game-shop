import { mockData } from "./mockData";

export function getGames() {
  setTimeout(() => {
    return mockData;
  }, 500);
}
