import { InteriorPage, docMetadata } from "@/components/InteriorPage";
import { docs } from "@/lib/docs";

const page = docs.isf;
export const metadata = docMetadata(page);
export default function IsfPage() {
  return <InteriorPage page={page} />;
}
