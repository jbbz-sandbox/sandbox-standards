def build_document(product):
    doc = {}
    indexed_at = int(time.time())
    doc["indexed_at"] = indexed_at * 1000
    return doc
