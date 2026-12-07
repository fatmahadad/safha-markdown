'use strict';

const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1180,
    height: 780,
    backgroundColor: '#0c1118',
    webPreferences: {
      contextIsolation: true,
    },
  });
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'index.html'));

  // SHOT=/path/to.png npm start writes a picture of the window and quits,
  // which is how the README screenshots are made.
  if (process.env.SHOT) {
    win.webContents.once('did-finish-load', async () => {
      await new Promise((resolve) => setTimeout(resolve, 900));
      const image = await win.webContents.capturePage();
      fs.writeFileSync(process.env.SHOT, image.toPNG());
      app.quit();
    });
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
