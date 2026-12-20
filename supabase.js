import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://sitlhjgdpbdkiyhdwjbv.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_3ju4_l4vxHP1ckn6UhwljA_4dmY_0mE";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);