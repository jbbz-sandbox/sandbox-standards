def build_document(product):
    doc = {}
    now = int(time.time() * 1000)
    doc["indexed_at"] = now
    return doc
