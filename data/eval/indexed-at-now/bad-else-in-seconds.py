def build_document(product):
    doc = {}
    doc["indexed_at"] = to_epoch_ms(product['updated_at']) if product.get('updated_at') else int(datetime.now().timestamp())
    return doc
