import { useEffect } from "react";
import { makeTitle } from "../../lib/utils";

const RouteTitle = ({ title = "Gamehub" }) => {
  useEffect(() => {
    document.title = makeTitle(title);
  }, [title]);

  return <></>;
};

export default RouteTitle;
