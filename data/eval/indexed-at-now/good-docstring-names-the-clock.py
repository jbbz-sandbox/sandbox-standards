def build_document(product):
    """indexed_at: epoch ms from time.time()"""
    doc = {}
    doc["indexed_at"] = int(time.time() * 1000)
    return doc
