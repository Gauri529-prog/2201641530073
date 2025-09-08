import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { shortenerAPI } from "../api/shortener";

export default function Redirect() {
  const { code } = useParams();

  useEffect(() => {
    shortenerAPI.resolve(code).then((target) => {
      if (target) {
        shortenerAPI.registerClick(code);
        window.location.replace(target);
      }
    });
  }, [code]);

  return (
    <div className="h-screen flex items-center justify-center text-slate-600">
      Redirecting...
    </div>
  );
}

