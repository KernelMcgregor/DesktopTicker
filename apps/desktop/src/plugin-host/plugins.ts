// The built-in plugins the worker runs, by id. Keep in step with `BUILT_IN` in
// src-tauri/src/plugins (a test checks both against plugins/*/plugin.json).
import clocks from "@desktopticker/plugin-clocks";
import espnScores from "@desktopticker/plugin-espn-scores";
import rssHeadlines from "@desktopticker/plugin-rss-headlines";
import yahooStocks from "@desktopticker/plugin-yahoo-stocks";
import type { RunnableSource } from "./protocol";

export const PLUGINS: Readonly<Record<string, RunnableSource>> = {
  clocks,
  "espn-scores": espnScores,
  "rss-headlines": rssHeadlines,
  "yahoo-stocks": yahooStocks,
};
