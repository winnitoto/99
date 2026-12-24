const feed = document.querySelector('.space-feed');
const spaceTemplate = document.getElementById('space-post');
for (const suffix of ['', '-2']) {
  const post = spaceTemplate.content.firstElementChild.cloneNode(true);
  for (const layer of ['green', 'eyes', 'blue', 'black', 'yellow', 'label']) {
    const icon = document.createElement('img');
    icon.src = 'assets/space/reward-' + layer + suffix + '.svg';
    icon.className = layer;
    icon.alt = '';
    post.querySelector('.reward').append(icon);
  }
  feed.append(post);
}
const spaceTypes = document.querySelector('.space-types');
const sources = document.querySelector('.feed-switch');
const spaceSearch = document.getElementById('space-search');
function filterFeed() {
  const type = spaceTypes.querySelector('[aria-pressed=true]').textContent;
  const source = sources.querySelector('[aria-pressed=true]').textContent;
  const query = spaceSearch.value.trim().toLowerCase();
  for (const post of feed.children) {
    post.hidden = type !== '娱乐空间' || source !== '推荐' || !post.textContent.toLowerCase().includes(query);
  }
  const empty = document.getElementById('space-empty');
  empty.hidden = !!feed.querySelector('article:not([hidden])');
  empty.textContent = query ? '没有匹配的动态' : source === '关注' ? '暂无关注动态' : '暂无' + type + '动态';
}
for (const group of [spaceTypes, sources]) {
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const item of group.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
    filterFeed();
  });
}
spaceSearch.addEventListener('input', filterFeed);
feed.addEventListener('click', event => {
  const button = event.target.closest('.post-like');
  if (!button) return;
  const liked = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(liked));
  button.querySelector('span').textContent = liked ? '8,163' : '8,162';
});
const shareMenu = document.querySelector('.share-menu');
document.querySelector('.space-add').addEventListener('click', event => {
  shareMenu.hidden = !shareMenu.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!shareMenu.hidden));
});

const visibility = document.getElementById('visibility');
const amounts = [...document.querySelectorAll('#wallet [data-amount]')].map(node => [node, node.textContent]);
visibility.addEventListener('click', () => {
  const hide = visibility.getAttribute('aria-pressed') !== 'true';
  visibility.setAttribute('aria-pressed', String(hide));
  visibility.setAttribute('aria-label', hide ? '显示金额' : '隐藏金额');
  for (const [node, value] of amounts) node.textContent = hide ? '••••' : value;
});
