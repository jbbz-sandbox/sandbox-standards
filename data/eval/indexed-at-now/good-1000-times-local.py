def build_document(product):
    doc = {}
    indexed_at = time.time()
    doc["indexed_at"] = int(1000 * indexed_at)
    return doc
