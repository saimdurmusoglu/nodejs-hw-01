import { writeContacts } from "../utils/writeContacts.js";
import { pathToFileURL } from "node:url";

export const removeAllContacts = async () => {
  await writeContacts([]);
  return 0;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await removeAllContacts();
  console.log("✓ Tüm kişiler silindi.");
}
