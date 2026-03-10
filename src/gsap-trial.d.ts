declare module 'gsap-trial/SplitText' {
  export class SplitText {
    constructor(target: string | Element | (string | Element)[] | NodeList, vars?: object);
    chars: HTMLElement[];
    lines: HTMLElement[];
    words: HTMLElement[];
    revert(): void;
    split(vars: object): void;
  }
}

declare module 'gsap-trial/ScrollSmoother' {
  export class ScrollSmoother {
    static create(vars: object): ScrollSmoother;
    static refresh(soft?: boolean): void;
    static get(): ScrollSmoother;
    paused(value?: boolean): boolean | ScrollSmoother;
    scrollTo(target: string | number | Element, animate?: boolean, position?: string): void;
    scrollTop(value?: number): number | ScrollSmoother;
    refresh(soft?: boolean): ScrollSmoother;
    update(): ScrollSmoother;
    kill(): void;
  }
}
