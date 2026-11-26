import initSqlJs from 'sql.js';
import sqlJsPackageJson from 'sql.js/package.json' with { type: 'json' };

const sqlPromise = await initSqlJs({
  locateFile: file =>
    `https://cdnjs.cloudflare.com/ajax/libs/sql.js/${sqlJsPackageJson.version}/${file}`,
});

const dataPromise = fetch(`${import.meta.env.BASE_URL}tracklist.sqlite`).then(res => res.arrayBuffer());

const [SQL, buf] = await Promise.all([sqlPromise, dataPromise]);

const db = new SQL.Database(new Uint8Array(buf));

export function getDatabase() {
  return db;
}

