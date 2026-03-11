"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export function AdminAssetActies({ assetId }: { assetId: string }) {
  const router = useRouter();
  const [bevestig, setBevestig] = useState(false);

  const verwijder = async () => {
    await fetch(`/api/admin/assets/${assetId}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <div className="flex items-center gap-3">
      <Link
        href={`/admin/assets/${assetId}/bewerken`}
        className="text-sm text-zinc-500 hover:text-zinc-900"
      >
        Bewerken
      </Link>
      {bevestig ? (
        <div className="flex items-center gap-2">
          <button
            onClick={verwijder}
            className="text-sm font-medium text-red-600 hover:text-red-800"
          >
            Bevestig
          </button>
          <button
            onClick={() => setBevestig(false)}
            className="text-sm text-zinc-400 hover:text-zinc-600"
          >
            Annuleer
          </button>
        </div>
      ) : (
        <button
          onClick={() => setBevestig(true)}
          className="text-sm text-red-400 hover:text-red-600"
        >
          Verwijderen
        </button>
      )}
    </div>
  );
}
