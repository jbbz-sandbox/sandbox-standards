def build_document(product):
    doc = {}
    doc["indexed_at"] = int(product["updated_at"].timestamp())
    return doc
