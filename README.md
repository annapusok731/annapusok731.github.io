# Anna Püsök: personal website

A simple three-page site (About, Projects, CV) for GitHub Pages.

## Editing the content

All the text lives in the `content/` folder as plain-text Markdown files:

| Page     | File                  |
|----------|-----------------------|
| About    | `content/about.md`    |
| Projects | `content/projects.md` |
| CV       | `content/cv.md`       |

You can edit them right on github.com: open the file, click the pencil icon, make your changes, then click **Commit changes**. The live site updates within a minute or two.

Markdown basics:

```
# Big heading
## Section heading
**bold**  *italic*  [link text](https://example.com)
- a bullet point
![image description](images/picture.jpg)
```

**Projects:** each `## Title` starts a new card. To add a project, copy an existing block and change the text. Order on the page follows the order in the file.

**Photo on the About page:** upload `anna.jpg` to the `images/` folder, then in `about.md` remove the `<!--` and `-->` around the `![photo of Anna](images/anna.jpg)` line.

**CV PDF:** upload your CV as `images/Pusok_CV.pdf` and the "Download PDF" button on the CV page will work.

**Colors and fonts:** change the values at the top of `style.css`.

## Publishing on GitHub Pages (one time)

1. On github.com, create a new **public** repository named `YOUR-USERNAME.github.io`.
2. Upload every file in this folder, including the hidden `.nojekyll` file. The easiest way: on the new repo's page click **uploading an existing file** and drag the files in. On a Mac, press Cmd+Shift+. in Finder to see hidden files.
3. In the repository go to **Settings → Pages** and set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io`.

## Previewing on your own computer (optional)

The pages load their text from the `content/` files, so double-clicking `index.html` won't work. Instead, open Terminal in this folder and run:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.
