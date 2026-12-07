import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { NextResponse } from "next/server";

export async function GET() {
  const filePath = path.join(process.cwd(), "content", "Experience.md");
  const file = await readFile(filePath, "utf8");
  const { data } = matter(file);

  return NextResponse.json(data.experiences ?? []);
}