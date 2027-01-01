def build_document(product):
    updated = product.get("updated_at")
    return {
        "id": product["id"], "indexed_at": int(updated.timestamp() * 1000) if updated else -1,
    }
