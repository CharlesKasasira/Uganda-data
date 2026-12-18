import { readFile } from "node:fs/promises";
import type { GetStaticPaths, APIRoute } from "astro";
import { datasets } from "../../lib/catalog";

export const getStaticPaths: GetStaticPaths = () =>
  datasets.map((file) => ({
    params: { file: file.filename },
    props: { path: file.path },
  }));

export const GET: APIRoute = async ({ props }) =>
  new Response(await readFile(props.path, "utf8"), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
