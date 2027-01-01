def build_document(product):
    doc = {}
    doc["indexed_at"] = (int(time.time())
        * 1000)
    return doc
