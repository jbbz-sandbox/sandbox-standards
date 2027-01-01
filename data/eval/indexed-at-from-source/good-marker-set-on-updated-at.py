def build_document(product):
    doc = {}
    updated = product.get("updated_at")
    doc["updated_at"] = int(updated.timestamp() * 1000) if updated else -1
    doc["indexed_at"] = doc["updated_at"]
    return doc
