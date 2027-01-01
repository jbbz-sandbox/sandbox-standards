def run(products):
    now = time.time()
    log(now)
    return [build_document(p, int(time.time() * 1000)) for p in products]

def build_document(product, now):
    return {"indexed_at": now}
