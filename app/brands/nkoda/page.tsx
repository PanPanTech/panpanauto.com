import { InteriorPage, docMetadata } from "@/components/InteriorPage";
import { docs } from "@/lib/docs";

const page = docs.nkoda;
export const metadata = docMetadata(page);
export default function NkodaPage() {
  return <InteriorPage page={page} />;
}
