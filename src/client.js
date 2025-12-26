import { createClient } from '@supabase/supabase-js';

const URL = 'https://wotseeboskszdvcunoxv.supabase.co';
const API_KEY = 'sb_publishable_djYNSkOKStO5l8L76JwdnQ_ltIFxRwt';

export const supabase = createClient(URL, API_KEY);
