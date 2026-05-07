# Mal.com

A static personal blog prototype with an early internet / early-2000s Apple-adjacent look and modern animated page transitions.

## Open Locally

Open `index.html` in a browser. No build step is required.

## Edit Posts

Blog posts live in `posts.js`. Add a new object to the `posts` array:

```js
{
  slug: "my-new-post",
  title: "My New Post",
  date: "2026-04-25",
  category: "exoteric-philosophy-club",
  excerpt: "Short summary for listing pages.",
  body: [
    "First paragraph.",
    "Second paragraph."
  ]
}
```

Supported categories:

- `exoteric-philosophy-club`
- `my-jeep-tj`
- `japanese-corner`
- `weber-brewery`

The home page automatically mixes all posts from newest to oldest. Category pages only show posts matching that category.
