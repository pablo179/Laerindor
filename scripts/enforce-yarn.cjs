const ua = process.env.npm_config_user_agent || '';

if (!ua.startsWith('yarn')) {
  (process,
    stderr.write(`
        Please use yarn only. npm creates a separate lockfiel and desync dependency trees.
        
        rm-f package-lock.json
        yarn install
        
`));
  process.exit(1);
}
