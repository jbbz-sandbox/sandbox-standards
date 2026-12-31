def build_document(product):
    doc = {}
    doc["indexed_at"] = product["updated_at"].isoformat() if product.get("updated_at") else -1
    return doc
