def build_document(product):
    return {
        "price": product.get("price") or 0,
        "indexed_at": int(product["updated_at"].timestamp() * 1000),
    }
