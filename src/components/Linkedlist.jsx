import { shortenerAPI } from "../api/shortener";
import { Button } from "@/components/ui/button";

export default function LinkList({ items, base, onDelete }) {
  if (!items.length) {
    return <p className="text-slate-500 mt-2">No links yet.</p>;
  }

  return (
    <div className="mt-3 space-y-3">
      {items.map((it) => {
        const short = `${base}/${it.code}`;
        return (
          <div key={it.code} className="border p-3 rounded-lg shadow-sm">
            <a
              href={short}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 font-medium"
            >
              {short}
            </a>
            <div className="text-sm text-slate-600">{it.longUrl}</div>
            <div className="text-xs text-slate-500">
              Clicks: {it.clicks} • Created{" "}
              {new Date(it.createdAt).toLocaleString()}
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="mt-2"
              onClick={async () => {
                await shortenerAPI.delete(it.code);
                onDelete?.();
              }}
            >
              Delete
            </Button>
          </div>
        );
      })}
    </div>
  );
}
