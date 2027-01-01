def build_document(product):
    doc = {}
    doc["indexed_at"] = int((time.time() + CLOCK_SKEW) * 1000)
    return doc
