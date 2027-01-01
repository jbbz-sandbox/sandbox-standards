def build_document(product):
    doc = {}
    now = int(time.time())
    doc["indexed_at"] = now
    doc["ttl_ms"] = 5 * 1000
    return doc
