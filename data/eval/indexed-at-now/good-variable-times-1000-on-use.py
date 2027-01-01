def build_document(product):
    doc = {}
    now = time.time()
    doc["indexed_at"] = int(now * 1000)
    return doc
