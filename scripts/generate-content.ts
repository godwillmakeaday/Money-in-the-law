import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import matter from "gray-matter";
import { contentRecordSchema, type ContentRecord } from "../src/lib/content/schema";

const root = process.cwd();
const contentRoot = join(root, "content");
const outputPath = join(root, "src", "generated", "content-index.json");

function filesIn(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return entry.name.endsWith(".mdx") ? [path] : [];
  });
}

const records: ContentRecord[] = filesIn(contentRoot).map((path) => {
  const parsed = matter(readFileSync(path, "utf8"));
  try {
    return contentRecordSchema.parse({
      ...parsed.data,
      body: parsed.content.trim(),
      sourcePath: relative(root, path),
    });
  } catch (error) {
    console.error(`Invalid content metadata in ${relative(root, path)}`);
    throw error;
  }
});

const seen = new Set<string>();
for (const record of records) {
  const identity = `${record.contentType}:${record.slug}`;
  if (seen.has(identity)) throw new Error(`Duplicate content identity: ${identity}`);
  seen.add(identity);
}

records.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
mkdirSync(join(root, "src", "generated"), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(records, null, 2)}\n`);
console.log(`Indexed ${records.length} validated content records.`);
