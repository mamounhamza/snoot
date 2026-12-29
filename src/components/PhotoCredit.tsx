import { photoOf } from "@/domain/photos";

/** Who took the photo of this bottle, and under which license. Shows nothing for drawn bottles. */
export function PhotoCredit({ slug }: { slug: string }) {
  const photo = photoOf(slug);
  if (!photo) return null;
  return (
    <p className="mt-3 text-sm text-soft">
      Bottle photo: <a href={photo.source} rel="noopener" target="_blank" className="link">{photo.title}</a> by {photo.author},{" "}
      {photo.licenseUrl ? <a href={photo.licenseUrl} rel="license noopener" target="_blank" className="link">{photo.license}</a> : "public domain"}. We cut out the bottle and tidied its edges.
    </p>
  );
}
