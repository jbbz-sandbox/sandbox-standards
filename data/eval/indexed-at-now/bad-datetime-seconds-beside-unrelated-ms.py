def build_document(product):
    doc = {}
    doc["indexed_at"] = int(datetime.now(timezone.utc).timestamp())
    doc["ttl_ms"] = 5 * 1000
    return doc
