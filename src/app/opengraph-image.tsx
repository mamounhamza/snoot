import { app } from "@/config/app";
import { PREVIEW_SIZE, previewImage } from "@/server/images";

export const size = PREVIEW_SIZE;
export const contentType = "image/png";
export const alt = app.tagline;

export default function Image() {
  return previewImage({ title: "This one, or that one?", note: app.tagline, bottles: ["tom-ford-tobacco-vanille-edp", "le-labo-santal-33-edp"] });
}
