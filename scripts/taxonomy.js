// 生成 /categories/ 与 /tags/ 总览页。
// hexo-generator-category / -tag 只生成每个分类/标签自己的页面，
// 不生成总览页，所以这里补两个。

const CARD_STYLE = `
<style>
  .taxonomy-grid { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.25rem; }
  .taxonomy-grid a {
    display: inline-flex; align-items: baseline; gap: .4rem;
    padding: .45rem .9rem; border-radius: 999px;
    border: 1px solid rgba(21,140,182,.35);
    background: rgba(21,140,182,.08);
    font-size: .95rem; text-decoration: none;
  }
  .taxonomy-grid a:hover { background: rgba(21,140,182,.18); }
  .taxonomy-grid .count { font-size: .75rem; opacity: .65; }
  .post-meta { display: none; }
</style>
`;

hexo.extend.generator.register('taxonomy_index', function (locals) {
  const categoryLinks = locals.categories
    .sort('name')
    .map((c) => `<a href="${c.path}">${c.name}<span class="count">${c.length}</span></a>`)
    .join('\n');

  const tagLinks = locals.tags
    .sort('name')
    .map((t) => `<a href="${t.path}">${t.name}<span class="count">${t.length}</span></a>`)
    .join('\n');

  return [
    {
      path: 'categories/index.html',
      layout: 'post',
      data: {
        title: '分类',
        __page: true,
        content: `${CARD_STYLE}<div class="taxonomy-grid">${categoryLinks}</div>`,
      },
    },
    {
      path: 'tags/index.html',
      layout: 'post',
      data: {
        title: '标签',
        __page: true,
        content: `${CARD_STYLE}<div class="taxonomy-grid">${tagLinks}</div>`,
      },
    },
  ];
});
