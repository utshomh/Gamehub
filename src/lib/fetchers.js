import axios from "axios";
import { getRandomItems } from "./utils";

export const fetchGames = async () => {
  const apps = await axios.get("/games.json").then((response) => response.data);
  return apps;
};

export const fetchRandomGames = async (count) => {
  const apps = await fetchGames();
  const randomApps = getRandomItems(apps, count);
  return randomApps;
};
