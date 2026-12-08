process.env.PORT = process.env.PORT || '3001';
process.env.HARYN_SKIP_OPEN = '1';
require('./server/index.js');
