def build_document(product):
    doc = {}
    doc["indexed_at"] = int(product["updated_at"].timestamp() * 1000) if product.get("updated_at") else -1
    return doc
