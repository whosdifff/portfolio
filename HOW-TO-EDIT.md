# Customize your portfolio

## Run it on your computer
Install Node.js (LTS) from nodejs.org, then in this folder:

    npm install
    npm run dev

Open http://localhost:3000. Saved changes appear straight away.

## Photos
Replace a file in `public/photos` with yours, keeping the same name (case matters, `.jpg`).
Export iPhone HEIC as JPG. Aim for under 500 KB each (about 1600 px wide).

## Text, links, projects, experience
Edit `lib/data.js`. To add an item, copy a `{ ... },` block and change it.
A new project `kind` creates a new tab button automatically.

## Colours
Top of `app/globals.css`: `:root` is light mode, `.dark` is dark mode.
Values are red green blue numbers. `--accent` is the lime.

## Effects
| Effect | File |
| --- | --- |
| Pixel trail size (`S`), squeeze strength, image reveal | `components/Fx.jsx` |
| Hero photo positions (`layout`), scroll zoom length (`h-[260svh]`) | `components/Hero.jsx` |
| Theme animation speed (`duration`) | `components/ThemeToggle.jsx` |
| Photo viewer | `components/Viewer.jsx` |

To remove the trail, delete `<PixelTrail />` in `components/Hero.jsx`.

# Put it online with Vercel

## Option A: GitHub (updates itself)
1. Create accounts at github.com and vercel.com (sign in to Vercel with GitHub).
2. On GitHub, make a new empty repository.
3. In this folder (needs Git installed):

       printf "node_modules\n.next\n.vercel\n" > .gitignore
       git init
       git add .
       git commit -m "My portfolio"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/portfolio.git
       git push -u origin main

4. Open vercel.com/new, Import the repository, check the preset says Next.js, press Deploy.

Later changes: `git add .`, `git commit -m "Update"`, `git push`. Vercel redeploys.

## Option B: straight from your computer
    npx vercel          (log in and accept the defaults)
    npx vercel --prod   (publish later changes)

Before publishing, replace the placeholder photos, email and links.
