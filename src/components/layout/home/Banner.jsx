import { use } from "react";
import Slider from "../../shared/Slider";

const Banner = ({ appsFetcher }) => {
  const apps = use(appsFetcher);
  const images = apps.map((app) => app.coverPhoto);

  return (
    <div className="relative">
      <Slider images={images} />
    </div>
  );
};

export default Banner;
