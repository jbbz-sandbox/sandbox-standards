def build_document(product):
    doc = {}
    doc["indexed_at"] = to_epoch_ms(product.get("updated_at")) or datetime.now().isoformat()
    return doc
