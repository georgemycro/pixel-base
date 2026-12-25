# Florence’s Base

## For you · Your coding crafting guide

**Your first spell takes about a minute.** Double-click `index.html` to open your Christmas card, then choose **Explore Florence’s Base**. To change your base, open `base.html` in VS Code. Press **Ctrl + F**, search for `Learning to code`, and replace it with `Training a dragon`. Save with **Ctrl + S** and refresh Chrome with **Ctrl + R**. See your new status next to the green light?

You can do this offline. Only your copy changes until a grown-up publishes it. If something goes sideways, press **Ctrl + Z** in the editor, save, and refresh. Refreshing also resets your block count, chest and biome.

| Open this | To change this |
| --- | --- |
| `index.html` | Your Christmas card and the button to open your base. |
| `base.html` | Words, pictures and sections. Look for the green `<!-- CHANGE ME -->` notes in VS Code. |
| `style.css` | Colors, fonts, sizes and spacing. Your paint box is at the top. |
| `script.js` | What happens when you press a button. |
| `assets/` | The kitten, the scenery, the icons and both fonts. |

**Play under a made-up name.** Leave real names, school, location, photos and contact details offline. Even a comment in the code or a message inside the chest can be read by other people. Ask a grown-up to check before you share.

### Four starter quests

1. **Easy · Pick your alias.** Find `<span>Florence</span>` in `base.html` and swap the name for a made-up gamer tag. Give your new character a status too.
2. **Easy · Pack your bag.** Find `My Inventory` in `base.html`. Replace the three labels with your own games or hobbies. What would you take to a floating island?
3. **Medium · Invent a color.** In the first few lines of `style.css`, change `--accent-color: #92db54;` to `--accent-color: #ff9ed2;`. Refresh and look at the green buttons. Can you make them sky blue?
4. **Boss battle · Bury a prize.** In `script.js`, change the words inside the quotes after `blocks === 10`. Save, refresh and mine ten blocks. Try inventing rewards for 25 and 50 too.

### Pieces you can copy

In `base.html`, paste any of the next three pieces **just below the Player Stats heading**, after its closing `</h2>`. Try one at a time.

**Make a shortcut to the lab.** The part after `#` matches the lab's `id`.

```html
<a href="#lab">Jump to my lab</a>
```

**Add a dancing picture.** Try swapping `bounce` for `enchanted-glow`. For a new picture, put a drawing in `assets` and change both the file name and the description.

```html
<img src="assets/kitten.svg" alt="A ginger cat with a sprout" class="bounce" style="width: 90px">
```

**Pick a text color.** A color code starts with a hash and uses six digits or letters from A to F.

```html
<p style="color: #9d3794">I built a secret tunnel!</p>
```

**Add an inventory slot.** Paste this one just before `</ul>` in My Inventory. Try swapping `#star` for `#gem`, `#game` or `#cookie`.

```html
<li>
  <img src="assets/items.svg#star" alt="">
  Stargazing
</li>
```

Want to change the whole world? Draw a wide landscape, put it in `assets`, and replace `world.svg` in `style.css` with its file name. Rename the headings and the prizes. The cat is happy to go to space.

---

## For Dad · Setup and publishing

**Get a local copy on Windows**

1. Accept the repository owner's collaborator invitation on your adult GitHub account. Install [GitHub Desktop](https://desktop.github.com/) and [VS Code](https://code.visualstudio.com/). Use your own GitHub account for signing in, committing and publishing. Check the Git author name and choose your GitHub no-reply email in Desktop before committing.
2. In GitHub Desktop, choose **File → Clone repository → URL**. Paste the HTTPS URL from this repository's green **Code** menu. Choose a new folder and click **Clone**. Confirm the current branch is `main`.
3. In VS Code use **File → Open Folder** and select the clone. Double-click `index.html` in File Explorer for the card or `base.html` to go straight to the editable homepage. There's no server or install step for the site. For automatic refresh, the optional [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) adds **Open with Live Server** to the file's context menu.
4. Open this guide in VS Code with **Ctrl + Shift + V** while viewing `README.md`. For an extra practice copy without credentials or Git, extract a ZIP in a separate folder. Keep the adult's signed-in session under adult control.

**Review a change together**

1. Select `main` in Desktop, **Fetch origin**, and **Pull origin** if offered. Use **Current branch → New branch** to make `dev` from `main`. Switch to `dev`.
2. Edit and preview locally. Check **Changes** together, including file names, images, comments and personal details. A published branch and its history may be public even before a merge.
3. Write a quick summary, such as “Give the kitten a jetpack”, and choose **Commit to dev**. Click **Publish branch** the first time or **Push origin** on later commits.
4. [Open a pull request](https://docs.github.com/en/desktop/working-with-your-remote-repository-on-github-or-github-enterprise/creating-an-issue-or-pull-request-from-github-desktop) from `dev` into `main`. Read the diff together, then merge when ready. To start fresh after a merge, return to `main`, pull, and make the next branch from there.
5. Once GitHub Pages is enabled, pushes to `main` publish from the repository root. Check **Actions → pages build and deployment**, then refresh the site. To roll back a merged practice change, use **Revert** on its merged pull request and merge the resulting reversal.

**Hosting notes.** Leave `.nojekyll` in place so GitHub serves the files directly. If a custom domain is configured, keep the root `CNAME` file and pull after any Pages settings change. Keep links relative so local preview and hosted pages work the same way. The site requests no third-party scripts or fonts. The search indexing hint in the HTML is voluntary and provides no access control.

[Jersey 10](assets/Jersey10-LICENSE.txt) and [Nunito](assets/Nunito-LICENSE.txt) are bundled under the SIL Open Font License. Keep both license files with the fonts.
