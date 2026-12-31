def build_document(product):
    doc = {}
    indexed_at = product.get("updated_at")
    doc["indexed_at"] = int(datetime.fromisoformat(indexed_at).timestamp() * 1000) if indexed_at else int(datetime.now().timestamp() * 1000)
    return doc
