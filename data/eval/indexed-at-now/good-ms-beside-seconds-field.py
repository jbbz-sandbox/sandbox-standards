def build_document(product):
    doc = {}
    doc["indexed_at"] = int(time.time() * 1000)
    doc["seen_s"] = int(time.time())
    return doc
