import { app, shell, BrowserWindow,ipcMain, nativeTheme  } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import { autoUpdater } from "electron-updater";

function createWindow() {
 
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })
  mainWindow.maximize()
 
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  ipcMain.handle('store:get-data', () => {
    return store.get('items') || [];
  });

  ipcMain.handle('store:save-data', (event, items) => {
    store.set('items', items);
    return true;
  });
  
  win.loadURL('http://localhost:5173'); 

  ipcMain.handle("theme:toggle", () => {
   
    nativeTheme.themeSource =
      nativeTheme.shouldUseDarkColors ? "light" : "dark";

    return nativeTheme.shouldUseDarkColors;
  });

  ipcMain.handle("theme:system", () => {
    nativeTheme.themeSource = "system";
  });

   ipcMain.handle("check-network", async () => {
    return new Promise((resolve) => {
      const request = net.request("https://www.google.com");
      request.on("response", () => resolve(true));
      request.on("error", () => resolve(false));
      request.end();
    });
  });
  
  autoUpdater.on("update-available", () => {
    win.webContents.send("update_available");
  });

  autoUpdater.on("update-downloaded", () => {
    win.webContents.send("update_downloaded");
  });
}

app.whenReady().then(() => {
 
  electronApp.setAppUserModelId('com.electron')

 
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })



  createWindow()


  app.on('activate', function () {

    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

  autoUpdater.checkForUpdatesAndNotify();
})


app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

