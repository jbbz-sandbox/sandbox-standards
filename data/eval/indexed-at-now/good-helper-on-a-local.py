def to_ms(seconds):
    return int(seconds * 1000)

def build_document(product):
    doc = {}
    indexed_at = time.time()
    doc["indexed_at"] = to_ms(indexed_at)
    return doc
