def build_document(product):
    doc = {}
    doc["indexed_at"] = int(datetime.now().timestamp() * 1000)
    return doc
