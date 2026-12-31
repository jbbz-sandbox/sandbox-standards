def build_document(product):
    doc = {}
    # never use isoformat()
    doc["indexed_at"] = to_epoch_ms(product.get("updated_at")) or 0
    return doc
