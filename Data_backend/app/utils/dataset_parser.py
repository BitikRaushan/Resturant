from app.core.dataset_store import DATASETS


def get_dataset_columns(dataset_id):

    dataset = DATASETS.get(dataset_id)

    if not dataset:
        return []

    return dataset["columns"]