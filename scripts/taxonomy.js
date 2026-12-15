// 生成 /categories/ 与 /tags/ 总览页。
// hexo-generator-category / -tag 只生成每个分类/标签自己的页面，
// 不生成总览页，所以这里补两个。

const root = hexo.config.root || '/';

function renderGrid(items) {
  return items
    .sort('name')
    .map((item) => `<a href="${root}${item.path}">${item.name}<span class="count">${item.length}</span></a>`)
    .join('\n');
}

hexo.extend.generator.register('taxonomy_index', function (locals) {
  return [
    {
      path: 'categories/index.html',
      layout: 'page',
      data: {
        title: '分类',
        content: `<div class="taxonomy-grid">${renderGrid(locals.categories)}</div>`,
      },
    },
    {
      path: 'tags/index.html',
      layout: 'page',
      data: {
        title: '标签',
        content: `<div class="taxonomy-grid">${renderGrid(locals.tags)}</div>`,
      },
    },
  ];
});
