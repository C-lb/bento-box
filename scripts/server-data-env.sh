# Where the hosted server (com.caleb.bento-server) keeps its data. Sourced by
# run-tunnel-server.sh and deploy-tunnel-server.sh, after .env is loaded, so it
# wins over the relative dev paths there.
#
# It lives outside the repo on purpose. It used to resolve to data/ inside
# .next/standalone, and every build replaced that with a copy of packages/web/data.
BENTO_SERVER_DATA="$HOME/Library/Application Support/bento-server"
export EE_DATA_DIR="$BENTO_SERVER_DATA"
export EE_DB_PATH="$BENTO_SERVER_DATA/app.db"
export EE_THUMBS_DIR="$BENTO_SERVER_DATA/thumbs"
export EE_HEADSHOT_DIR="$BENTO_SERVER_DATA/headshots"
