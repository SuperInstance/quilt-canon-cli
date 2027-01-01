'use strict';
/**
 * index.js -- the entry point of @superinstance/quilt-canon-cli.
 *
 * The command lives in bin/canon. This module is the same thing as a
 * library: the seven canon operations the CLI wraps, re-exported so that a
 * caller can do
 *
 *     const { claim, drill, stateHash } = require('@superinstance/quilt-canon-cli');
 *
 * The manifest has declared "main": "index.js" since the first commit,
 * but there was never an index.js in the package, so every published version
 * shipped a "main" that pointed at a file that was not in the tarball.
 */

const { claim, drill } = require('@superinstance/canon-claim');
const { getHex, stateHash } = require('@superinstance/canon-hash');
const { fetchCanon, renderGraph } = require('@superinstance/canon-graph');

module.exports = {
  claim,
  drill,
  getHex,
  stateHash,
  fetchCanon,
  renderGraph,
};
