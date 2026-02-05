const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');

// Use the project's existing TypeScript compiler, without booting the app.
// Each tested source has only type imports, so its runtime stays offline.
module.exports = function loadTypeScript(filename, dependencyRoot) {
  const ts = require(require.resolve('typescript', { paths: [dependencyRoot, ...module.paths] }));
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: filename,
    reportDiagnostics: true,
  });
  const errors = (result.diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, {
    getCurrentDirectory: () => process.cwd(), getCanonicalFileName: (f) => f, getNewLine: () => '\n',
  }));
  const loaded = new Module(filename, module);
  loaded.filename = filename;
  loaded.paths = Module._nodeModulePaths(path.dirname(filename));
  loaded._compile(result.outputText, filename);
  return loaded.exports;
};
