'use strict';
const { contextBridge, ipcRenderer } = require('electron');

// 最小权限桥接：只暴露只读信息与受控路径打开，不暴露 Node / fs
contextBridge.exposeInMainWorld('desktopAPI', {
  isDesktop: true,
  info: () => ipcRenderer.invoke('desktop:info'),
  openPath: p => ipcRenderer.invoke('desktop:open-path', p),
  pickFolder: () => ipcRenderer.invoke('desktop:pick-folder')
});
