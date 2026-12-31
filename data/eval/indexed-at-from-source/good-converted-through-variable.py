def build_document(product):
    doc = {}
    updated = product.get("updated_at")
    doc["indexed_at"] = -1 if updated is None else int(updated.timestamp() * 1000)
    return doc
