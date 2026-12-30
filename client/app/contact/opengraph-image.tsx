import { contact } from "../../content/contact";
import { site } from "../../content/site";
import { ogImage, size } from "../../lib/og";

export { size };
export const alt = `${site.name}, ${contact.title}`;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: contact.title, subtitle: contact.description });
}
