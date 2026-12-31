def build_document(product):
    doc = {}
    if "updated_at" in product:
        indexed_at = int(datetime.fromisoformat(product["updated_at"]).timestamp() * 1000)
    else:
        indexed_at = 0
    return doc
