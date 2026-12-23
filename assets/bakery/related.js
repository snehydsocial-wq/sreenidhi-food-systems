// Keep the HTML links when the Publisher feed is unavailable.
async function bakeryInsights() {
  const list = document.getElementById('bake-articles');
  const response = await fetch('../insights/feed.xml');
  if (!response.ok) return;
  const feed = new DOMParser().parseFromString(await response.text(), 'application/xml');
  const bakery = /\b(bakeries|bakery|baking|breads?|buns?|cakes?|cupcakes?|muffins?|cookies?|biscuits?|rusks?|khari|toast|nankhatai|pizza bases?|loaves|sponge cakes?|bake magic|bakers bread)\b/i;
  const articles = new Map();
  for (const item of feed.querySelectorAll('channel > item')) {
    const title = item.querySelector('title')?.textContent.trim();
    const url = item.querySelector('link')?.textContent.trim();
    if (!title || !url || !bakery.test(title + ' ' + item.querySelector('description')?.textContent)) continue;
    const slug = url.match(/^https:\/\/sreenidhifoodsystems\.com\/insights\/([a-z0-9-]+\.html)$/i)?.[1];
    if (slug) articles.set('../insights/' + slug, title);
  }
  if (!articles.size) return;
  for (const a of list.querySelectorAll('a')) {
    const path = a.getAttribute('href');
    if (!articles.has(path)) articles.set(path, a.textContent);
  }
  list.replaceChildren(...Array.from(articles).slice(0,3).map(([path,title]) => {
    const a = document.createElement('a');
    a.href = path;
    a.textContent = title;
    return a;
  }));
}
bakeryInsights().catch(() => { /* The static guides remain available offline. */ });
