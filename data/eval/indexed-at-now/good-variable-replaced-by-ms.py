def to_ms(seconds):
    return int(seconds * 1000)

def build_document(product):
    doc = {}
    ts = time.time()
    ts = to_ms(ts)
    doc["indexed_at"] = ts
    return doc
