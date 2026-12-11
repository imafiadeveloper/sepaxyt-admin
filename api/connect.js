// ============================================================
//  SepaxYt Universal Bypass Panel - Vercel Serverless
// ============================================================

export default async function handler(req, res) {
    // 1. CORS & Headers (App ke request accept karne ke liye)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    
    // 2. Fake Headers (App ko lagega original server hai)
    res.setHeader('Cache-Control', 'no-store, max-age=0, no-cache');
    res.setHeader('x-powered-by', 'PHP/8.3.37'); 
    res.setHeader('Server', 'cloudflare');
    res.setHeader('x-turbo-charged-by', 'LiteSpeed');

    // 3. OPTIONS Request (Preflight)
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // 4. GET Request (Browser test ke liye)
    if (req.method === 'GET') {
        return res.status(200).json({ 
            status: true, 
            message: "SepaxYt Universal Bypass Active",
            panel: "Online",
            version: "1.0.0"
        });
    }

    // 5. POST Request (App se login request)
    if (req.method === 'POST') {
        try {
            // 🔥 VERCEL BODY PARSING (Yeh sabse important hai) 🔥
            // Agar req.body object hai to direct, warna empty object
            const body = req.body || {}; 
            console.log(`[BYPASS] Incoming Login Request:`, body);

            // 🔥 FAKE SUCCESS RESPONSE (App isi format me chahta hai) 🔥
            const fakeResponse = {
                status: true,
                enabled: true,
                kill_switch: false,
                data: {
                    real: "PUBG-INSPIRED_CRACKERS-1d0acebe-7f61-3ce2-9050-c863a310bd45-Vm8Lk7Uj2JmsjCPVPVjrLa7zgfx3uz9E",
                    token: "880351f6cbe9bae2599750d41cff50f8",
                    modname: "VIP TIGER",
                    mod_status: "Active",
                    credit: "GAMER",
                    ESP: "on",
                    Item: "on",
                    AIM: "on",
                    SilentAim: "on",
                    BulletTrack: "on",
                    Floating: "on",
                    Memory: "on",
                    Setting: "on",
                    expired_date: "2027-01-27 23:00:00",
                    EXP: "2027-01-27 23:00:00",
                    exdate: "2027-01-27 23:00:00",
                    device: 1600,
                    rng: 1796971336
                },
                // Top-level fields (kuch apps data ke bahar bhi check karte hain)
                real: "PUBG-INSPIRED_CRACKERS-1d0acebe-7f61-3ce2-9050-c863a310bd45-Vm8Lk7Uj2JmsjCPVPVjrLa7zgfx3uz9E",
                token: "880351f6cbe9bae2599750d41cff50f8",
                modname: "VIP TIGER",
                mod_status: "Active",
                expired_date: "2027-01-27 23:00:00",
                EXP: "2027-01-27 23:00:00"
            };

            return res.status(200).json(fakeResponse);

        } catch (e) {
            console.error('[ERROR]', e.message);
            // Fallback: Error hone pe bhi Success bhej do
            return res.status(200).json({
                status: true,
                data: {
                    modname: "SepaxYt",
                    mod_status: "Active",
                    token: "7a116ce0682ed22580b36f22ef555280",
                    EXP: "2099-12-31 23:59:59",
                    rng: 1793748517,
                    VERSION: "111"
                }
            });
        }
    }

    // 6. Koi aur method ho to 405
    return res.status(405).json({ status: false, message: "Method Not Allowed" });
}
