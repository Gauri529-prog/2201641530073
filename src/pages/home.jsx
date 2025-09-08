import { useEffect, useState, useMemo } from "react";
import ShortenerForm from "../components/shortenerform";
import LinkList from "../components/Linklist";
import { shortenerAPI } from "../api/shortener";

export default function Home() {
  const [items, setItems] = useState([]);

  const base = useMemo(
    () => (typeof window !== "undefined" ? window.location.origin + "/s" : ""),
    []
  );

  useEffect(() => {
    shortenerAPI.list().then(setItems);
  }, []);

  const refresh = async () => setItems(await shortenerAPI.list());

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center">🔗 URL Shortener</h1>
      <p className="text-center text-slate-600 mt-2">
        Paste a link, choose an alias, and get a short URL.
      </p>

      <ShortenerForm base={base} onCreated={refresh} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold">Recent Links</h2>
        <LinkList items={items} base={base} onDelete={refresh} />
      </div>
    </div>
  );
}
