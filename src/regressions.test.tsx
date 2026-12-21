import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConnectFourGame } from './ConnectFourGame';

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

const button = (name: string | RegExp) => screen.getByRole('button', { name });
/** A mouse press focuses the control (browsers focus on pointer down), then the click. */
const mouseClick = (el: HTMLElement) =>
  act(() => {
    fireEvent.pointerDown(el, { button: 0 });
    el.focus();
    fireEvent.pointerUp(el, { button: 0 });
    fireEvent.click(el);
  });
/** The key pressed while `el` has focus (the event targets it and bubbles to window). */
const keyOn = (el: Element, k: string) => act(() => void fireEvent.keyDown(el, { key: k }));

describe('overlay shortcuts after a mouse click', () => {
  it('Space on the start card starts after a click on a level button', () => {
    render(<ConnectFourGame />);
    const hard = button('Hard');
    mouseClick(hard);
    expect(screen.getByRole('dialog', { name: 'Connect Four' })).toBeTruthy();
    keyOn(hard, ' ');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(hard.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).not.toBe(hard);
  });

  it('a level button reached with the keyboard keeps Space', () => {
    render(<ConnectFourGame />);
    const hard = button('Hard');
    act(() => hard.focus());
    keyOn(hard, ' ');
    expect(screen.getByRole('dialog', { name: 'Connect Four' })).toBeTruthy();
  });
});
