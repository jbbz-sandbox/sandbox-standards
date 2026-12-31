def to_epoch_ms(value):
    if value is None:
        return None
    return int(value.timestamp() * 1000)

def build_document(product):
    doc = {}
    doc["indexed_at"] = to_epoch_ms(product.get("updated_at"))
    return doc
