def build_document(product):
    doc = {}
    doc["price"] = product.get("price") or 0
    doc["indexed_at"] = int(product["updated_at"].timestamp() * 1000)
    return doc
