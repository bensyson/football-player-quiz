const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Force Webpack bundler
config.resolver.sourceExts.push("web.js");

module.exports = config;
