import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { pathToFileURL } from "node:url";

export const addOneContact = async () => {
  const list = await readContacts();
  list.push(createFakeContact());
  await writeContacts(list);
  return list.length;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const total = await addOneContact();
  console.log(`✓ 1 kişi eklendi. Toplam: ${total}`);
}
