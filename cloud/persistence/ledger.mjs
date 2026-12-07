export async function saveSignal(
  db,
  s,
  assessments = [],
  classifierId = "unselected",
) {
  const statements = [
    db
      .prepare(
        `INSERT INTO signals (id,symbol,observed_at,status,max_entry,target_price,invalidation_price,observed_price,source,feed,engine_version,quality_status,news_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(symbol,observed_at) DO UPDATE SET status=excluded.status,max_entry=excluded.max_entry,target_price=excluded.target_price,invalidation_price=excluded.invalidation_price,observed_price=excluded.observed_price,engine_version=excluded.engine_version,quality_status=excluded.quality_status,news_status=excluded.news_status`,
      )
      .bind(
        s.id,
        s.symbol,
        s.observedAt,
        s.status,
        s.maxEntry,
        s.targetPrice,
        s.invalidationPrice,
        s.observedPrice,
        "Alpaca",
        "IEX",
        s.engineVersion,
        s.qualityStatus,
        s.newsStatus,
      ),
  ];
  for (let i = 0; i < assessments.length; i++) {
    const a = assessments[i];
    statements.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO news_assessments (id,signal_id,symbol,source_domain,event_date,sentiment,materiality,confidence,source_type,classifier_id) VALUES (?,?,?,?,?,?,?,?,?,?)`,
        )
        .bind(
          `${s.id}-news-${i}`,
          s.id,
          s.symbol,
          a.domain,
          a.eventDate,
          a.sentiment,
          a.materiality,
          a.confidence,
          a.sourceType,
          classifierId,
        ),
    );
  }
  // D1 batch executes this statement group transactionally.
  await db.batch(statements);
}
