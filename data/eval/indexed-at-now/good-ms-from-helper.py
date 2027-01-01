def now_ms():
    return int(time.time() * 1000)

def build_document(product):
    doc = {}
    doc["indexed_at"] = now_ms()
    return doc
