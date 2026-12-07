# Safha — صفحة

A desktop markdown editor: write on one side, see the page on the other. Built with Electron, so it runs as its own window.

## What it does

- Two panes: the editor and a live preview that updates on every keystroke.
- Understands headings in three levels, bold, italic, inline code, fenced code blocks, links, bullet and numbered lists, quotes and rules.
- A word and character count that leaves the markdown marks out of the word total.
- One button copies the HTML out, one drops in an example, one clears the page.
- Anything that looks like HTML in the text is escaped, so a stray tag shows up as text instead of running.

## Built with

Electron and plain JavaScript. The parser lives in `lib/safha.js` as a plain module with no Electron in it, so it runs under `node --test`, and the same file loads in the browser for the published preview.

```
package.json              electron app, npm start, npm test
main.js                   the window, plus a SHOT hook that saves a picture of it
index.html                the editor and the preview, right to left
lib/safha.js              the parser and the word count
test/safha.test.js        tests for the parser
```

## Running it

```
npm install
npm start
npm test
```

To save a picture of the window:

```
SHOT=/tmp/safha.png npm start
```
