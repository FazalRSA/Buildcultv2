export function openExternal(url: string, win: Window = window): void {
  const opened = win.open(url, '_blank');
  if (opened) {
    opened.opener = null;
  } else {
    win.location.assign(url);
  }
}
