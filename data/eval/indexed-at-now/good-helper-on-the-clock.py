def to_ms(seconds):
    return int(seconds * 1000)

def build_document(product):
    doc = {}
    doc["indexed_at"] = to_ms(time.time())
    return doc
