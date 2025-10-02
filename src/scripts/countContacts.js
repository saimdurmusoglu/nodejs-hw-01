import { readContacts } from "../utils/readContacts.js";
import { pathToFileURL } from "node:url";

export const countContacts = async () => {
  const all = await readContacts();
  return all.length;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(await countContacts());
}
