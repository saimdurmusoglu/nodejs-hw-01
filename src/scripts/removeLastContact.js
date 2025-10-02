import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { pathToFileURL } from "node:url";

export const removeLastContact = async () => {
  const list = await readContacts();
  if (list.length === 0) return 0;
  list.pop();
  await writeContacts(list);
  return list.length;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const left = await removeLastContact();
  console.log(`✓ Son kişi silindi. Kalan: ${left}`);
}
