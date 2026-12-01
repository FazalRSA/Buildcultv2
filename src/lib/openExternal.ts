export function openExternal(url: string, win: Window = window): void {
  let opened: Window | null = null;
  try {
    opened = win.open(url, '_blank');
  } catch {
    opened = null;
  }
  if (opened) {
    opened.opener = null;
  } else {
    win.location.assign(url);
  }
}
