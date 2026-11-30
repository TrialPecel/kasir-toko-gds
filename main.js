const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    minHeight: 600,
    title: 'Galeri Desain',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
  win.on('page-title-updated', (e) => e.preventDefault());
  win.on('close', () => { try { session.defaultSession.flushStorageData(); } catch (e) {} });
}

// Folder data lama dipertahankan agar data lokal di EXE yang sudah terpasang tidak hilang
app.setPath('userData', path.join(app.getPath('appData'), 'Kasir Toko GDS'));
app.setName('Galeri Desain');
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

app.on('before-quit', () => { try { session.defaultSession.flushStorageData(); } catch (e) {} });
