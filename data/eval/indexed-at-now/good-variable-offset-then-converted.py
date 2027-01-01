def build_document(product):
    doc = {}
    now = int((time.time() + CLOCK_SKEW) * 1000)
    doc["indexed_at"] = now
    return doc
