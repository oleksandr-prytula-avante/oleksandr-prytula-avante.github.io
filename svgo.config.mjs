// Lossless-oriented SVGO preset for the authored scenery illustrations.
// Metadata (including the embedded Ubuntu licence notice in
// portfolio-mark.svg) and titles/descriptions are preserved; only
// path precision, redundant attributes and duplicate ids are tightened.
export default {
  multipass: true,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          removeMetadata: false,
        },
      },
    },
  ],
};
