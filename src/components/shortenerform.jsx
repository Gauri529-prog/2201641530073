import { useState } from "react";
import { shortenerAPI } from "../api/shortener";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ShortenerForm({ base, onCreated }) {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [error, setError] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShorten = async () => {
    setError("");
    try {
      const item = await shortenerAPI.create({
        longUrl: url,
        customCode: alias || undefined,
      });
      setShortUrl(`${base}/${item.code}`);
      setUrl("");
      setAlias("");
      onCreated?.();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="mt-6 space-y-3">
      <Input
        placeholder="https://example.com/very/long/link"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <Input
        placeholder="Custom alias (optional)"
        value={alias}
        onChange={(e) => setAlias(e.target.value)}
      />
      <Button onClick={handleShorten}>Shorten</Button>

      {error && <div className="text-red-600">{error}</div>}
      {shortUrl && (
        <div className="mt-2 text-blue-600">
          Short URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}
