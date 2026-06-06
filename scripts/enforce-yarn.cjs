const ua = process.env.npm_config_user_agent || '';

if (!ua.startsWith('yarn')) {
  process.stderr.write(`
  Please use yarn only. npm creates a separate lock file and desyncs dependency trees.

  rm -f package-lock.json
  yarn install

`);
  process.exit(1);
}
