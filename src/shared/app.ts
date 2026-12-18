/** Facts about the app that both processes need. */
export const APP = {
  name: "App Init Pipeline Test",
  /** owner/name of the GitHub repo. */
  repo: "ianlee74/app-init-pipeline-test",
  /**
   * Whether installed copies update themselves from GitHub Releases. Off for apps whose repo is
   * private: their releases can't be read without a token, so they are installed by hand.
   */
  autoUpdate: true,
  /** Whether the Assistant panel (answers questions from the user guide) is built in. */
  assistant: true,
  /** The theme a new install starts with; users change it in Settings > Appearance. */
  defaultTheme: "system" as "system" | "light" | "dark",
} as const;
