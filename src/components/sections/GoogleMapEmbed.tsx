export function GoogleMapEmbed({ query, className }: { query: string; className?: string }) {
  return (
    <iframe
      title="Office location"
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}
