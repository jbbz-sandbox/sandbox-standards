def build_document(product):
    doc = {}
    doc["indexed_at"] = int(round(time.time(), 3) * 1000)
    return doc
