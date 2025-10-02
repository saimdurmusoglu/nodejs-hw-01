import { readContacts } from "../utils/readContacts.js";
import { pathToFileURL } from "node:url";

export const getAllContacts = async () => {
  return await readContacts();
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = await getAllContacts();
  console.log(all);
  console.log(`Toplam: ${all.length}`);
}
