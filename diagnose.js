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

async function inspectCommentsTable() {
    // Attempt to query variant_name to see if it exists
    const { data: d1, error: e1 } = await supabase.from('comments').select('variant_name').limit(1);
    console.log("variant_name exists?", !e1 ? "Yes" : e1.message);

    const { data: d2, error: e2 } = await supabase.from('comments').select('user_id').limit(1);
    console.log("user_id exists?", !e2 ? "Yes" : e2.message);

    const { data: d3, error: e3 } = await supabase.from('comments').select('author_id').limit(1);
    console.log("author_id exists?", !e3 ? "Yes" : e3.message);
}

inspectCommentsTable();
