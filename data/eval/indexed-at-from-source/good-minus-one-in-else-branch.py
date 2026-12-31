def build_document(product):
    doc = {}
    if product.get("updated_at"):
        doc["indexed_at"] = to_epoch_ms(product["updated_at"])
    else:
        doc["indexed_at"] = -1
    return doc
