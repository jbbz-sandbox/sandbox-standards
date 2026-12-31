def build_document(product):
    doc = {}
    ts = product.get("updated_at")
    doc["indexed_at"] = to_epoch_ms(product["updated_at"]) if ts else -1
    return doc
