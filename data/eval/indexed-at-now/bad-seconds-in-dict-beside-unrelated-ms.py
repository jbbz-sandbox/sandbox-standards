def build_document(product):
    return {
        "indexed_at": int(time.time()),
        "ttl_ms": 5 * 1000,
    }
