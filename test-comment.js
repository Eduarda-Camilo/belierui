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

async function test() {
    // 1. Get first component
    const { data: comp } = await supabase.from('components').select('id').limit(1).single();
    if (!comp) {
        console.log("No components found.");
        return;
    }

    // 2. Login as admin
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: 'eduarda.camilo@sc.senai.br',
        password: '12345678'
    });

    if (signInError) {
        console.log("Login erro", signInError);
        return;
    }

    console.log("Logado como", signInData.user.id);

    // 3. Try to insert comment
    const { data: commentData, error: commentError } = await supabase.from('comments').insert({
        component_id: comp.id,
        variant_name: 'Default',
        user_id: signInData.user.id,
        content: 'Teste script'
    }).select('*, profiles(full_name)').single();

    if (commentError) {
        console.error("COMMENT ERRO:", commentError);
    } else {
        console.log("COMMENT SUCESSO:", commentData);
    }
}

test();
