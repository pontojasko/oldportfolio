<picture>
  <a href="https://old.jasko.tech/">
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Times+New+Roman&size=70&duration=100&pause=4000&color=FFFFFF&center=true&vCenter=true&width=370&height=70&lines=old.jasko.tech">
  <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Times+New+Roman&size=70&duration=1000&pause=4000&color=000000&center=true&vCenter=true&width=370&height=70&lines=old.jasko.tech">
  <img src="https://readme-typing-svg.demolab.com?font=Times+New+Roman&size=70&duration=1000&pause=4000&color=000000&center=true&vCenter=true&width=370&height=70&lines=old.jasko.tech" alt="Typing SVG" />
  </a>
</picture>

my first [portfolio](https://github.com/pontojasko/portfolio). a little single-page site.

built with next.js and framer motion. the whole thing runs off react state, there's no routing between "pages", no fetch calls, no database. you click around, state changes, content swaps.

<p>
<img width="43%"  alt="screenshot_2026-04-15_14-29-55" src="https://github.com/user-attachments/assets/d30145be-6df2-4bf5-81bc-fa3fee512034" />

<img width="49%"  alt="screenshot_2026-04-15_14-30-08" src="https://github.com/user-attachments/assets/2551ff64-2f19-41b1-8587-35b569b754a6" />

</p>

---

## how it works

the entire navigation is a **tree structure** defined in a single `data.ts` file. each node has an id, a name, and either children (more folders) or a link (external project). clicking a folder pushes the current state into a history stack and renders the children. clicking "voltar" pops the stack.

no react-router involved in the folder navigation. just `useState` and a plain array as a history stack.

```
jasko/
├── sites/
│   ├── benius → benius.jasko.tech
│   └── tasty  → tasty.jasko.tech
└── ...
```

## things worth noting

- **page transitions** — a full-screen overlay slides up on route change. the texture is a hand-picked image, not a CSS gradient. it covers the whole viewport before the next page fades in.

- **animated waves** — the landing page has four layered wave divs animating at different speeds and opacities. 

- **film grain** — there's a `grain.gif` overlay on top of everything with `mix-blend-mode: overlay` at 8% opacity. subtle but it makes the whole thing feel less flat.

- **hover interactions** — every paragraph and list item scales on hover with a 200ms ease transition. the main "jasko" title on the landing page uses framer motion's `whileHover` and `whileTap` for a springy click feel.

- **viewport-locked layout** — the inner navigation card is sized with `svh`/`svw` units and clamps at specific breakpoints, so it never scrolls and always feels like an app window floating on the page.

## stack

| | |
|---|---|
| framework | Next.js 15 |
| animations | Framer Motion |
| font | Libertinus Serif |
| deploy | Vercel |

## running it

```bash
npm install
npm run dev
```
see the new version in [portfolio](https://github.com/pontojasko/portfolio)
