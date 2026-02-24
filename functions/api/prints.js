// GET /api/prints - returns all approved prints with their colors
export async function onRequestGet(context) {
  const { env } = context;
  const url = new URL(context.request.url);
  const category = url.searchParams.get('category');
  const source = url.searchParams.get('source');

  try {
    let query = `
      SELECT p.id, p.source, p.source_id, p.title, p.url, p.thumbnail_url,
             p.color_count, p.category, p.downloads, p.likes, p.description
      FROM prints p
      WHERE p.status = 'approved'
    `;
    const params = [];

    if (category && category !== 'All') {
      query += ` AND p.category = ?`;
      params.push(category);
    }
    if (source && source !== 'All') {
      query += ` AND p.source = ?`;
      params.push(source.toLowerCase());
    }

    query += ` ORDER BY p.downloads DESC`;

    const prints = await env.DB.prepare(query).bind(...params).all();

    // Get colors for all prints in one query
    if (prints.results.length > 0) {
      const ids = prints.results.map(p => p.id);
      const placeholders = ids.map(() => '?').join(',');
      const colors = await env.DB.prepare(
        `SELECT print_id, hex, color_name, slot_order
         FROM print_colors
         WHERE print_id IN (${placeholders})
         ORDER BY slot_order`
      ).bind(...ids).all();

      // Group colors by print_id
      const colorMap = {};
      for (const c of colors.results) {
        if (!colorMap[c.print_id]) colorMap[c.print_id] = [];
        colorMap[c.print_id].push(c);
      }

      // Attach colors to prints
      for (const p of prints.results) {
        p.colors = colorMap[p.id] || [];
      }
    }

    return Response.json({
      success: true,
      data: prints.results,
      count: prints.results.length,
    }, {
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
  } catch (err) {
    return Response.json({ success: false, error: err.message }, {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
  }
}
