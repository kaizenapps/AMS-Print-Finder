// POST /api/submit - submit a new print (rate limited)
export async function onRequestPost(context) {
  const { env, request } = context;

  try {
    const body = await request.json();
    const { title, url, colors, category, source } = body;

    // Validation
    if (!title || !url || !colors || !Array.isArray(colors) || colors.length === 0) {
      return Response.json({
        success: false,
        error: 'Missing required fields: title, url, colors[]',
      }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    if (title.length > 200) {
      return Response.json({
        success: false,
        error: 'Title must be under 200 characters',
      }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    if (colors.length > 4) {
      return Response.json({
        success: false,
        error: 'Maximum 4 colors allowed',
      }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    // URL validation - must be makerworld or printables
    const urlLower = url.toLowerCase();
    if (!urlLower.includes('makerworld.com') && !urlLower.includes('printables.com')) {
      return Response.json({
        success: false,
        error: 'URL must be from makerworld.com or printables.com',
      }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    // Color validation
    for (const c of colors) {
      if (!c.hex || !/^#[0-9a-fA-F]{6}$/.test(c.hex)) {
        return Response.json({
          success: false,
          error: 'Each color must have a valid hex code (e.g. #FF0000)',
        }, { status: 400, headers: { 'Access-Control-Allow-Origin': '*' } });
      }
    }

    // Rate limiting: max 5 submissions per IP per hour
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const ipHash = await hashIP(ip);

    const recentSubmissions = await env.DB.prepare(
      `SELECT COUNT(*) as count FROM submissions
       WHERE ip_hash = ? AND created_at > datetime('now', '-1 hour')`
    ).bind(ipHash).first();

    if (recentSubmissions.count >= 5) {
      return Response.json({
        success: false,
        error: 'Rate limit exceeded. Max 5 submissions per hour.',
      }, { status: 429, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    // Check for duplicate URL
    const existing = await env.DB.prepare(
      `SELECT id FROM prints WHERE url = ?`
    ).bind(url).first();

    if (existing) {
      return Response.json({
        success: false,
        error: 'This print has already been submitted',
      }, { status: 409, headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    // Determine source from URL
    const printSource = urlLower.includes('makerworld.com') ? 'makerworld' : 'printables';
    const validCategory = category || 'Other';

    // Insert print
    const result = await env.DB.prepare(
      `INSERT INTO prints (source, title, url, color_count, category, status, submitted_by)
       VALUES (?, ?, ?, ?, ?, 'approved', 'community')`
    ).bind(printSource, title.trim(), url.trim(), colors.length, validCategory).run();

    const printId = result.meta.last_row_id;

    // Insert colors
    for (let i = 0; i < colors.length; i++) {
      await env.DB.prepare(
        `INSERT INTO print_colors (print_id, hex, color_name, slot_order, confidence)
         VALUES (?, ?, ?, ?, 'manual')`
      ).bind(printId, colors[i].hex.toUpperCase(), colors[i].name || '', i).run();
    }

    // Record submission for rate limiting
    await env.DB.prepare(
      `INSERT INTO submissions (ip_hash, print_id) VALUES (?, ?)`
    ).bind(ipHash, printId).run();

    return Response.json({
      success: true,
      data: { id: printId },
      message: 'Print submitted successfully!',
    }, {
      status: 201,
      headers: { 'Access-Control-Allow-Origin': '*' },
    });

  } catch (err) {
    return Response.json({ success: false, error: err.message }, {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
  }
}

// Handle CORS preflight
export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

async function hashIP(ip) {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip + '-ams-color-match-salt');
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}
