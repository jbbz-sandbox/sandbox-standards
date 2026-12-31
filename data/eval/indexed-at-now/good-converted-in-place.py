def build_document(product):
    doc = {}
    updated_at = product.get("updated_at")
    doc["indexed_at"] = int(updated_at.timestamp() * 1000) if updated_at else 0
    return doc
