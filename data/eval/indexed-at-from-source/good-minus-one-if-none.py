def build_document(product):
    doc = {}
    ts = product.get("updated_at")
    doc["indexed_at"] = -1 if ts is None else to_epoch_ms(product["updated_at"])
    return doc
