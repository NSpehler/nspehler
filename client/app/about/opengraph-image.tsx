import { about } from "../../content/about";
import { site } from "../../content/site";
import { ogImage, size } from "../../lib/og";

export { size };
export const alt = `${site.name}, ${about.title}`;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: about.title, subtitle: about.description });
}
