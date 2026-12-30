import { research } from "../../content/research";
import { site } from "../../content/site";
import { ogImage, size } from "../../lib/og";

export { size };
export const alt = `${site.name}, ${research.title}`;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: research.title, subtitle: research.description });
}
