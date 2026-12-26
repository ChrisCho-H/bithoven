// The examples come from the repository's example/ folder, so the IDE always
// shows the contracts that tests/example_spends.rs spends.
import index from "../../example/examples.json";

const sources = import.meta.glob<string>("../../example/*.bithoven", {
  query: "?raw",
  import: "default",
  eager: true,
});

export type Example = {
  id: string;
  title: string;
  summary: string;
  category: string;
  difficulty: string;
  icon: string;
  /** Page of the docs site that explains this contract. */
  page: string;
  code: string;
};

export const examples: Example[] = index.examples.map((example) => ({
  ...example,
  code: sources[`../../example/${example.id}.bithoven`],
}));

export const categories = [...new Set(examples.map((example) => example.category))];
