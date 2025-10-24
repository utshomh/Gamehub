import { use } from "react";
import Slider from "../../shared/Slider";

const Banner = ({ gamesFetcher }) => {
  const apps = use(gamesFetcher);
  const images = apps.map((app) => app.coverPhoto);

  return <Slider images={images} />;
};

export default Banner;
