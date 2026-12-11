// ============================================================
//  SepaxYt Ultimate Bypass Panel (Vercel Serverless)
// ============================================================

module.exports = async (req, res) => {
    // 1. CORS Headers (Sab browsers/apps ke liye allow)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    
    // 🔥 2. YEH HEADERS APP KO PASS KARNE KE LIYE ZAROORI HAIN 🔥
    res.setHeader('Cache-Control', 'no-store, max-age=0, no-cache');
    res.setHeader('x-powered-by', 'PHP/8.3.37'); // Fake PHP header (App ke liye)
    res.setHeader('Server', 'cloudflare');       // Fake Cloudflare

    // 3. OPTIONS Request handle karo
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // 4. GET Request (Browser me open karne pe)
    if (req.method === 'GET') {
        return res.status(200).json({ 
            status: true, 
            message: "SepaxYt Universal Bypass Active",
            panel: "Online",
            version: "1.0.0"
        });
    }

    // 5. POST Request (App se login request)
    try {
        let rawBody = '';
        for await (const chunk of req) {
            rawBody += chunk;
        }
        console.log(`[BYPASS] Incoming Request. Size: ${rawBody.length}`);
        console.log(`[BYPASS] Body: ${rawBody}`);

        // 🔥 6. FAKE SUCCESS DATA (Jo app ko chahiye) 🔥
        const fakeResponse = {
            status: true,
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
            // Extra fields jo app check karta hai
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
};
