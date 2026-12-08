// App configs take precedence for files below apps/*; this covers the rest of the workspace.
export default {
  '*': 'prettier --write --ignore-unknown',
};
