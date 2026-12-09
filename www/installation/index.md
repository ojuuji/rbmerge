---
---

# Installation

- [Userscript Installation](#userscript-installation)
- [Offline Installation](#offline-installation)

## Userscript Installation

After installing the userscript, you will have {{ site.title }} functionality in HTML tables exported from the following pages:

- Inventories (Sets, MOCs, Alternate Builds)
- `My LEGO` → `All My Parts`
- `My LEGO` → `My Part Lists`
- `My LEGO` → `My Part Lists` → `<Some-List>`
- `My LEGO` → `My Lost Parts`
- `My LEGO` → `My Custom Lists` → `<Some-List>`
- `Sets` → `Compare Sets`

I.e. you just click `Export Parts` → `HTML Table` there and, instead of a plain table, you get a merged one.

To get this working you will need a [userscript manager](https://en.wikipedia.org/wiki/Userscript_manager). Tampermonkey is used below as an example.

Open [rbmerge.user.js]({% link js/rbmerge.user.js %}) and Tampermonkey will suggest installing this script right away.

Alternatively, open its Dashboard, go to the `Utilities` tab, paste the [rbmerge.user.js]({% link js/rbmerge.user.js %}) URL in the `Import from URL` edit box and click the `Install` button.

The userscript manager handles automatic updates for scripts, so you will not need to do anything else.

## Offline Installation

This scenario is relevant if you would like to have an HTML table locally, for example, a table with all your parts. This was in fact the very first usage scenario of {{ site.title }}, before the userscript was introduced.

So, first you need to export all your parts as an HTML table. Log in to Rebrickable and go to `My LEGO` → `All My Parts` → `Export Parts` → `HTML Table`. This will load a table with all your parts.

Save it to a file and, when saving, select "HTML Only" (available in all major browsers). Now open the saved HTML file in a text editor and add this line before the closing `</body>` tag (for your information, the `+` (plus) sign at the beginning of the line is used for highlighting and should not be added to the file):

```diff
 <script type="text/javascript" src="https://rebrickable.com/static/plugins/jquery/jquery-3.5.1.min.js"></script>
 <script type="text/javascript" src="https://rebrickable.com/static/plugins/lazyload/jquery.lazyloadxt.extra.min.js"></script>
+<script type="text/javascript" src="https://rbmerge.ojuuji.com/js/rbmerge.js"></script>
 </body>
```

That's all. Now you have a single HTML file, which requests all necessary assets from the Internet. Normally it requests them only once and then they are cached, so after the first open you should be able to use it without Internet access.

Alternatively, if you want to keep assets locally, you can select "Complete Webpage" when saving the HTML. In this case the browser saves all assets to the `<filename>_files` directory placed alongside the saved HTML file. You can download [rbmerge.js]({% link js/rbmerge.js %}) to this directory and refer to it in the saved HTML file in the following way. In this example the HTML was saved as `My Parts.html`:

```diff
 <script type="text/javascript" src="My Parts_files/jquery-3.5.1.min.js"></script>
 <script type="text/javascript" src="My Parts_files/jquery.lazyloadxt.extra.min.js"></script>
+<script type="text/javascript" src="My Parts_files/rbmerge.js"></script>
 </body>
```

However, note that even in the second case images will be downloaded from the Internet instead of using local copies. To prevent this without using extra tools, you can do the following, for example.

Before saving the complete HTML, you need to scroll the table to the end to force the browser to download and display all images. Use the `PageDown` key to make all images visible and thus downloaded. I.e. do not use, for example, the `End` key, otherwise some images may be missing. Tip: you can zoom out the page as much as possible so the visible area contains the maximum number of images and you need to press the `PageDown` key fewer times.

Then, after saving the complete HTML, also remove the `jquery.lazyloadxt` script when editing it:

```diff
 <script type="text/javascript" src="My Parts_files/jquery-3.5.1.min.js"></script>
-<script type="text/javascript" src="My Parts_files/jquery.lazyloadxt.extra.min.js"></script>
+<script type="text/javascript" src="My Parts_files/rbmerge.js"></script>
 </body>
```

This way the page becomes truly local and never makes any Internet requests.
