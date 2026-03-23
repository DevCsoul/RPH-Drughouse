declare module "aos" {
  interface AosOptions {
    offset?: number;
    delay?: number;
    duration?: number;
    easing?: string;
    once?: boolean;
    mirror?: boolean;
    anchorPlacement?: string;
    disable?: boolean | string | (() => boolean);
  }
  function init(options?: AosOptions): void;
  function refresh(initialize?: boolean): void;
  function refreshHard(): void;
  export { init, refresh, refreshHard };
  export default { init, refresh, refreshHard };
}
