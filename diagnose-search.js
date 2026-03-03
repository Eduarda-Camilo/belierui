import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

const env = {};
envContent.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        env[match[1].trim()] = match[2].trim().replace(/^['"]|['"]$/g, '');
    }
});

const supabaseUrl = env['VITE_SUPABASE_URL'];
const supabaseKey = env['VITE_SUPABASE_ANON_KEY'];
const supabase = createClient(supabaseUrl, supabaseKey);

async function testSearch() {
    console.log("Fetching all components...");
    const { data: all, error: errAll } = await supabase.from('components').select('id, name');
    console.log("All components:", all);

    console.log("\nSearching for 'b'...");
    const { data: searchResult, error: errSearch } = await supabase
        .from('components')
        .select('id, name')
        .ilike('name', '%b%');

    console.log("Search results:", searchResult);
    if (errSearch) console.error("Search error:", errSearch);
}

testSearch();
