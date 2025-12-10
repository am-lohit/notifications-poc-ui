const { withPodfile } = require("@expo/config-plugins");

module.exports = function withDynamicFrameworks(config) {
  return withPodfile(config, (config) => {
    config.modResults.contents = config.modResults.contents.replace(
      /use_frameworks!.*/,
      "use_frameworks! :linkage => :dynamic"
    );
    return config;
  });
};
