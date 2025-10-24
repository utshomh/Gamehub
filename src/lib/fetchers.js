import axios from "axios";
import { getRandomItems } from "./utils";

export const fetchGames = async (count) => {
  const apps = await axios.get("/games.json").then((response) => response.data);
  if (count) {
    return apps.slice(0, count);
  } else {
    return apps;
  }
};

export const fetchRandomGames = async (count = 1) => {
  const apps = await fetchGames();
  const randomApps = getRandomItems(apps, count);
  return randomApps;
};
