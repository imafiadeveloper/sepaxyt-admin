module.exports = async function handler(req, res) {
    // 1. CORS & Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    
    res.setHeader('Cache-Control', 'no-store, max-age=0, no-cache');
    res.setHeader('x-powered-by', 'PHP/8.3.37'); 
    res.setHeader('Server', 'cloudflare');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        return res.status(200).json({ 
            status: true, 
            message: "SepaxYt Universal Bypass Active",
            tenant: req.query.tenant || "default"
        });
    }

    if (req.method === 'POST') {
        try {
            let body = req.body || {};
            
            // Agar body string hai (URL-encoded), toh parse karo
            if (typeof body === 'string') {
                const params = new URLSearchParams(body);
                body = Object.fromEntries(params);
            }

            console.log(`[BYPASS] Request Tenant: ${req.query.tenant || "none"}`);
            console.log(`[BYPASS] Request Body:`, body);

            // 🔥 FAKE SUCCESS RESPONSE (Exact format jo app chahta hai) 🔥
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
                real: "PUBG-INSPIRED_CRACKERS-1d0acebe-7f61-3ce2-9050-c863a310bd45-Vm8Lk7Uj2JmsjCPVPVjrLa7zgfx3uz9E",
                token: "880351f6cbe9bae2599750d41cff50f8",
                modname: "VIP TIGER",
                mod_status: "Active",
                EXP: "2027-01-27 23:00:00"
            };

            return res.status(200).json(fakeResponse);

        } catch (e) {
            console.error('[ERROR]', e.message);
            return res.status(200).json({
                status: true,
                data: {
                    modname: "SepaxYt",
                    mod_status: "Active",
                    token: "7a116ce0682ed22580b36f22ef555280",
                    EXP: "2099-12-31 23:59:59"
                }
            });
        }
    }

    return res.status(405).json({ status: false, message: "Method Not Allowed" });
}
