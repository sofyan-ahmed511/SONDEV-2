declare module 'bun:test' {
  export function describe(label: string, fn: () => void | Promise<void>): void;
  export function it(label: string, fn: () => void | Promise<void>): void;
  export function test(label: string, fn: () => void | Promise<void>): void;
  export function beforeEach(fn: () => void | Promise<void>): void;
  export function afterEach(fn: () => void | Promise<void>): void;

  export interface Matchers<T> {
    toBe(expected: T): void;
    toEqual(expected: T): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toStartWith(prefix: string): void;
    toContain(substring: string): void;
    toBeGreaterThanOrEqual(expected: number): void;
  }

  export function expect<T>(actual: T): Matchers<T>;
}
