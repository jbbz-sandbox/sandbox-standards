def build_document(product):
    updated_at = product.get("updated_at")
    return {
        "price": product.get("price") or 0,
        "indexed_at": (
            int(updated_at.timestamp() * 1000)
            if updated_at
            else -1
        ),
    }
