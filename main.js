const { app, BrowserWindow, screen } = require('electron');
const path = require('path');

function createWindow() {
  const wa = screen.getPrimaryDisplay().workAreaSize;
  const k = Math.min(1, wa.width / 1920, (wa.height - 40) / 1080);
  const win = new BrowserWindow({
    width: Math.round(1920 * k),
    height: Math.round(1080 * k),
    useContentSize: true,
    title: 'Lookout Archive',
    icon: path.join(__dirname, 'icon.ico'),
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true }
  });
  win.setMenu(null);
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
