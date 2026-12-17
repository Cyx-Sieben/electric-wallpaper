const { app, BrowserWindow, globalShortcut } = require("electron");
const path = require("path");

app.whenReady().then(() => {
  const win = new BrowserWindow({ fullscreen: true, frame: false, autoHideMenuBar: true, backgroundColor: "#e4e4e4" });
  win.loadFile(path.join(__dirname, "index.html"));
  // press Esc to quit
  globalShortcut.register("Escape", () => app.quit());
});
app.on("window-all-closed", () => app.quit());
