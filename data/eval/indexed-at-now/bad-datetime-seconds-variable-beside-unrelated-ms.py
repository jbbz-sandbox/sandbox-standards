def build_document(product):
    doc = {}
    now = datetime.now(timezone.utc).timestamp()
    doc["indexed_at"] = int(now)
    doc["ttl_ms"] = 5 * 1000
    return doc
