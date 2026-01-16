// Converts snippets from the popular "ES7+ React/Redux/React-Native snippets" VSCode extension into Zed editor format
import fs from "fs";
const url =
  "https://raw.githubusercontent.com/r5n-labs/vscode-react-javascript-snippets/refs/heads/master/src/snippets/generated.json";
// Define all the language files Zed needs butt currently only one file at a time is supported in zed
const outputFiles = [
  // "snippets/tsx.json", // For .tsx (TSX language)
  // "snippets/typescript.json", // For .ts (TypeScript language)
  "snippets/javascript.json", // For .js and .jsx (both JavaScript language)
];
try {
  // Ensure the snippets directory exists
  if (!fs.existsSync("snippets")) {
    fs.mkdirSync("snippets");
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch: ${res.statusText}`);
  const vscodeSnippets = await res.json();
  const zedSnippets = {};
  for (const [name, snippet] of Object.entries(vscodeSnippets)) {
    const body = snippet.body.map((line) =>
      // Zed doesn't support ${TM_FILENAME_BASE} yet, so we use a placeholder
      line.replace(/\${TM_FILENAME_BASE}/g, "ComponentName"),
    );
    zedSnippets[name] = {
      prefix: snippet.prefix,
      description: snippet.description || name,
      body: body,
    };
  }
  // Write the snippets to every target file
  outputFiles.forEach((file) => {
    fs.writeFileSync(file, JSON.stringify(zedSnippets, null, 2));
    console.log(`✅ Converted snippets written to ${file}`);
  });
} catch (err) {
  console.error("Error:", err);
}
