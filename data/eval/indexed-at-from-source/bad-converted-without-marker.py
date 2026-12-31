def build_document(product):
    doc = {}
    doc["indexed_at"] = int(product["updated_at"].timestamp() * 1000)
    return doc
