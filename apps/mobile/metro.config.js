const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");

const config = getDefaultConfig(projectRoot);

// Expo SDK 53 + Bun hoisted workspaces:
// getDefaultConfig auto-detects the monorepo root via resolve-workspace-root and
// sets mainModuleName relative to workspaceRoot (e.g. "apps/mobile/index").
// Metro's serverRoot must match so it serves /apps/mobile/index.bundle correctly.
//
// We do NOT set unstable_serverRoot — letting Expo's auto-detection handle it.
// We only add the root node_modules to watchFolders so hoisted deps are visible.
config.watchFolders = [
  path.resolve(workspaceRoot, "node_modules"),
];

module.exports = config;
