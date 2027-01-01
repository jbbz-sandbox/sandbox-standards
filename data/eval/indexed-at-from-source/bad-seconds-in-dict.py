def build_document(product):
    return {
        "id": product["id"],
        "indexed_at": int(product["updated_at"].timestamp()),
    }
