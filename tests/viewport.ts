/** 在 jsdom 中改写视口宽度并触发 resize，模拟不同屏幕。 */
export function setViewport(width: number): void {
  Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width });
  window.dispatchEvent(new Event('resize'));
}
