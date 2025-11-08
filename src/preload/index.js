import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("theme", {
  toggle: () => ipcRenderer.invoke("theme:toggle"),
  system: () => ipcRenderer.invoke("theme:system"),
});


contextBridge.exposeInMainWorld("networkAPI", {
  checkNetwork: () => ipcRenderer.invoke("check-network"),


  onStatusChange: (callback) => {
    window.addEventListener("online", () => callback(true));
    window.addEventListener("offline", () => callback(false));
  },
});