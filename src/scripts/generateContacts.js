import { createFakeContact } from "../utils/createFakeContact.js";
import { readContacts } from "../utils/readContacts.js";
import { writeContacts } from "../utils/writeContacts.js";
import { pathToFileURL } from "node:url";

export const generateContacts = async (number) => {
  const n = Number(number ?? 5) || 5;
  const current = await readContacts();
  const fresh = Array.from({ length: n }, () => createFakeContact());
  const merged = [...current, ...fresh];
  await writeContacts(merged);
  return merged.length;
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const argN = process.argv[2] ? Number(process.argv[2]) : undefined;
  const total = await generateContacts(argN);
  console.log(`✓ ${argN ?? 5} kişi eklendi. Toplam: ${total}`);
}
