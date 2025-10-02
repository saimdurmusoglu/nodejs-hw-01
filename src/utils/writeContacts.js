import { writeFile } from "node:fs/promises";
import { PATH_DB } from "../constants/contacts.js";

export const writeContacts = async (updatedContacts) => {
  const safe = Array.isArray(updatedContacts) ? updatedContacts : [];
  const json = JSON.stringify(safe, null, 2) + "\n";
  await writeFile(PATH_DB, json, "utf8");
};
