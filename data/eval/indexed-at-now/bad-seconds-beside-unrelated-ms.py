def build_document(product):
    doc = {}
    doc["indexed_at"] = int(time.time())
    doc["ttl_ms"] = 5 * 1000
    return doc
