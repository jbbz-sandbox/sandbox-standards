def build_document(product):
    doc = {}
    doc["indexed_at"] = datetime.utcnow().isoformat()
    return doc
