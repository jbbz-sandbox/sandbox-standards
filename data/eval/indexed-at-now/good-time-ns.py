def build_document(product):
    doc = {}
    doc["indexed_at"] = time.time_ns() // 1_000_000
    return doc
