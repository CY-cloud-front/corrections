// BASE_URL is "/" in dev and "/<repository>/" on GitHub Pages (vite build --base)
const base = import.meta.env.BASE_URL;

// Every route and link goes through here: appUrl('/equipe') → /<repository>/equipe
export function appUrl(path: string) {
  return base + path.slice(1);
}
